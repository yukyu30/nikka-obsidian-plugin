import { Notice, Plugin, TFolder } from "obsidian";
import { NikkaApi } from "./api";
import { NikkaSettingTab } from "./settings";
import { generateFilename, renderTemplate } from "./template";
import { DEFAULT_SETTINGS, type NikkaSettings, type Diary } from "./types";

export default class NikkaSyncPlugin extends Plugin {
  settings: NikkaSettings = DEFAULT_SETTINGS;

  async onload() {
    await this.loadSettings();

    // リボンに同期ボタンを追加
    this.addRibbonIcon("refresh-cw", "Nikka: 日記を同期", () => {
      this.syncDiaries();
    });

    this.addCommand({
      id: "sync-diaries",
      name: "日記を同期",
      callback: () => this.syncDiaries(),
    });

    this.addCommand({
      id: "sync-diaries-force",
      name: "日記を強制同期（既存ファイルを上書き）",
      callback: () => this.syncDiaries({ force: true }),
    });

    this.addSettingTab(new NikkaSettingTab(this.app, this));

    if (this.settings.autoSyncOnStartup && this.settings.apiKey) {
      this.app.workspace.onLayoutReady(() => {
        this.syncDiaries();
      });
    }
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  async syncDiaries(options: { force?: boolean } = {}) {
    if (!this.settings.apiKey) {
      new Notice("APIキーが設定されていません");
      return;
    }

    const api = new NikkaApi(this.settings);

    try {
      new Notice("日記を取得中...");

      const diaries = await api.fetchDiaries({
        includeTags: this.settings.includeTags,
      });

      if (diaries.length === 0) {
        new Notice("同期する日記がありません");
        return;
      }

      await this.ensureFolderExists(this.settings.saveFolder);

      let created = 0;
      let updated = 0;
      let skipped = 0;

      for (const diary of diaries) {
        const result = await this.saveDiary(diary, options.force);
        if (result === "created") created++;
        else if (result === "updated") updated++;
        else skipped++;
      }

      const message = `同期完了: ${created}件作成, ${updated}件更新, ${skipped}件スキップ`;
      new Notice(message);
    } catch (error) {
      const message = error instanceof Error ? error.message : "不明なエラー";
      new Notice(`同期エラー: ${message}`);
      console.error("Nikka Sync Error:", error);
    }
  }

  private async ensureFolderExists(folderPath: string) {
    const folder = this.app.vault.getAbstractFileByPath(folderPath);
    if (!folder) {
      await this.app.vault.createFolder(folderPath);
    }
  }

  private async saveDiary(
    diary: Diary,
    force?: boolean
  ): Promise<"created" | "updated" | "skipped"> {
    const filename = generateFilename(this.settings.filenameTemplate, diary);
    const filePath = `${this.settings.saveFolder}/${filename}`;
    const content = renderTemplate(this.settings.template, diary);

    const existingFile = this.app.vault.getAbstractFileByPath(filePath);

    if (existingFile) {
      if (force) {
        await this.app.vault.modify(
          this.app.vault.getFileByPath(filePath)!,
          content
        );
        return "updated";
      }
      return "skipped";
    }

    await this.app.vault.create(filePath, content);
    return "created";
  }
}
