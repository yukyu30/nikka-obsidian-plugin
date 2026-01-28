import { App, Modal, Setting } from "obsidian";

export class TemplateEditModal extends Modal {
  private template: string;
  private onSave: (template: string) => void;

  constructor(app: App, template: string, onSave: (template: string) => void) {
    super(app);
    this.template = template;
    this.onSave = onSave;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();

    contentEl.createEl("h2", { text: "テンプレート編集" });

    contentEl.createEl("p", {
      text: "利用可能な変数:",
      cls: "setting-item-description",
    });

    const variableList = contentEl.createEl("ul", {
      cls: "setting-item-description",
    });
    const variables = [
      "{{title}} - 日記タイトル",
      "{{content}} - 本文",
      "{{date}} - 日付",
      "{{tags}} - タグ（カンマ区切り）",
      "{{tags:list}} - タグ（リスト形式）",
      "{{created_at}} - 作成日時",
      "{{updated_at}} - 更新日時",
    ];
    variables.forEach((v) => variableList.createEl("li", { text: v }));

    const textArea = contentEl.createEl("textarea", {
      cls: "nikka-template-textarea",
    });
    textArea.value = this.template;
    textArea.style.width = "100%";
    textArea.style.height = "300px";
    textArea.style.fontFamily = "monospace";
    textArea.style.marginTop = "10px";
    textArea.style.marginBottom = "10px";

    const buttonContainer = contentEl.createDiv({
      cls: "nikka-modal-buttons",
    });
    buttonContainer.style.display = "flex";
    buttonContainer.style.justifyContent = "flex-end";
    buttonContainer.style.gap = "10px";

    const cancelButton = buttonContainer.createEl("button", {
      text: "キャンセル",
    });
    cancelButton.addEventListener("click", () => this.close());

    const saveButton = buttonContainer.createEl("button", {
      text: "保存",
      cls: "mod-cta",
    });
    saveButton.addEventListener("click", () => {
      this.onSave(textArea.value);
      this.close();
    });
  }

  onClose() {
    const { contentEl } = this;
    contentEl.empty();
  }
}
