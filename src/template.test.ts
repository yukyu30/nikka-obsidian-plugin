import { describe, it, expect } from "vitest";
import { renderTemplate, sanitizeFilename } from "./template";
import type { Diary } from "./types";

const sampleDiary: Diary = {
  id: "1",
  title: "今日の日記",
  content: "今日は良い天気でした。",
  date: "2024-01-15",
  tags: ["日常", "天気"],
  created_at: "2024-01-15T10:00:00Z",
  updated_at: "2024-01-15T12:00:00Z",
};

describe("renderTemplate", () => {
  it("{{title}}を日記タイトルに置換できる", () => {
    const template = "# {{title}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("# 今日の日記");
  });

  it("{{content}}を本文に置換できる", () => {
    const template = "{{content}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("今日は良い天気でした。");
  });

  it("{{date}}を日付に置換できる", () => {
    const template = "日付: {{date}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("日付: 2024-01-15");
  });

  it("{{tags}}をカンマ区切りのタグに置換できる", () => {
    const template = "タグ: {{tags}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("タグ: 日常, 天気");
  });

  it("{{tags:list}}をObsidianのリスト形式に置換できる", () => {
    const template = "{{tags:list}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("- 日常\n- 天気");
  });

  it("{{created_at}}を作成日時に置換できる", () => {
    const template = "作成: {{created_at}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("作成: 2024-01-15T10:00:00Z");
  });

  it("{{updated_at}}を更新日時に置換できる", () => {
    const template = "更新: {{updated_at}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("更新: 2024-01-15T12:00:00Z");
  });

  it("存在しない変数は空文字に置換される", () => {
    const template = "{{unknown}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("");
  });

  it("複数の変数を同時に置換できる", () => {
    const template = "# {{title}}\n\n{{content}}\n\nタグ: {{tags}}";
    const result = renderTemplate(template, sampleDiary);
    expect(result).toBe("# 今日の日記\n\n今日は良い天気でした。\n\nタグ: 日常, 天気");
  });

  it("タグが空配列の場合は空文字になる", () => {
    const diary = { ...sampleDiary, tags: [] };
    const template = "タグ: {{tags}}";
    const result = renderTemplate(template, diary);
    expect(result).toBe("タグ: ");
  });

  it("タグがundefinedの場合は空文字になる", () => {
    const diary = { ...sampleDiary, tags: undefined };
    const template = "タグ: {{tags}}";
    const result = renderTemplate(template, diary);
    expect(result).toBe("タグ: ");
  });
});

describe("sanitizeFilename", () => {
  it("ファイル名に使えない文字を削除できる", () => {
    const result = sanitizeFilename("2024/01/15: 日記");
    expect(result).toBe("2024-01-15- 日記");
  });

  it("スラッシュをハイフンに置換できる", () => {
    const result = sanitizeFilename("2024/01/15");
    expect(result).toBe("2024-01-15");
  });

  it("コロンをハイフンに置換できる", () => {
    const result = sanitizeFilename("10:30:00");
    expect(result).toBe("10-30-00");
  });

  it("正常なファイル名はそのまま返す", () => {
    const result = sanitizeFilename("2024-01-15 日記");
    expect(result).toBe("2024-01-15 日記");
  });
});
