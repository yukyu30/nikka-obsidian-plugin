import { App, PluginSettingTab, Setting } from "obsidian";
import type NikkaSyncPlugin from "./main";
import { DEFAULT_SETTINGS } from "./types";

export class NikkaSettingTab extends PluginSettingTab {
  plugin: NikkaSyncPlugin;

  constructor(app: App, plugin: NikkaSyncPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl("h2", { text: "Nikka Diary Sync 設定" });

    new Setting(containerEl)
      .setName("API Key")
      .setDesc("nikka.yukyu.net のAPIキー")
      .addText((text) =>
        text
          .setPlaceholder("sk-xxxxxxxxxxxxx")
          .setValue(this.plugin.settings.apiKey)
          .onChange(async (value) => {
            this.plugin.settings.apiKey = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("API URL")
      .setDesc("APIのベースURL（開発時はhttp://localhost:3000）")
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.apiUrl)
          .setValue(this.plugin.settings.apiUrl)
          .onChange(async (value) => {
            this.plugin.settings.apiUrl = value || DEFAULT_SETTINGS.apiUrl;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("保存先フォルダ")
      .setDesc("日記を保存するフォルダパス")
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.saveFolder)
          .setValue(this.plugin.settings.saveFolder)
          .onChange(async (value) => {
            this.plugin.settings.saveFolder = value || DEFAULT_SETTINGS.saveFolder;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("ファイル名テンプレート")
      .setDesc("利用可能: {{date}}, {{title}}, {{id}}")
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.filenameTemplate)
          .setValue(this.plugin.settings.filenameTemplate)
          .onChange(async (value) => {
            this.plugin.settings.filenameTemplate =
              value || DEFAULT_SETTINGS.filenameTemplate;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("起動時に自動同期")
      .setDesc("Obsidian起動時に自動で日記を同期する")
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.autoSyncOnStartup)
          .onChange(async (value) => {
            this.plugin.settings.autoSyncOnStartup = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("タグを含める")
      .setDesc("日記のタグ情報を取得する")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.includeTags).onChange(async (value) => {
          this.plugin.settings.includeTags = value;
          await this.plugin.saveSettings();
        })
      );

    containerEl.createEl("h3", { text: "テンプレート" });
    containerEl.createEl("p", {
      text: "利用可能な変数: {{title}}, {{content}}, {{date}}, {{tags}}, {{tags:list}}, {{created_at}}, {{updated_at}}",
      cls: "setting-item-description",
    });

    new Setting(containerEl)
      .setName("ファイル内容テンプレート")
      .setDesc("日記ファイルの内容テンプレート")
      .addTextArea((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.template)
          .setValue(this.plugin.settings.template)
          .onChange(async (value) => {
            this.plugin.settings.template = value || DEFAULT_SETTINGS.template;
            await this.plugin.saveSettings();
          })
      );
  }
}
