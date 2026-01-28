import type { Diary } from "./types";

export function renderTemplate(template: string, diary: Diary): string {
  const tags = Array.isArray(diary.tags) ? diary.tags : [];
  const createdAt = diary.createdAt || "";
  // createdAtから日付部分を抽出（YYYY-MM-DD）
  const date = createdAt ? createdAt.split("T")[0] : "";

  const variables: Record<string, string> = {
    title: diary.title || "",
    content: diary.content || "",
    date: date,
    tags: tags.join(", "),
    "tags:list": tags.length > 0 ? tags.map((tag) => `- ${tag}`).join("\n") : "",
    created_at: createdAt,
    updated_at: diary.updatedAt || "",
  };

  return template.replace(/\{\{(\w+(?::\w+)?)\}\}/g, (_, key) => {
    return variables[key] ?? "";
  });
}

export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[\/\\]/g, "-")
    .replace(/:/g, "-")
    .replace(/[<>"|?*]/g, "");
}

export function generateFilename(
  template: string,
  diary: Diary
): string {
  const rendered = renderTemplate(template, diary);
  return sanitizeFilename(rendered);
}
