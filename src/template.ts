import type { Diary } from "./types";

export function renderTemplate(template: string, diary: Diary): string {
  const tags = Array.isArray(diary.tags) ? diary.tags : [];

  const variables: Record<string, string> = {
    title: diary.title || "",
    content: diary.content || "",
    date: diary.date || "",
    tags: tags.join(", "),
    "tags:list": tags.length > 0 ? tags.map((tag) => `- ${tag}`).join("\n") : "",
    created_at: diary.created_at || "",
    updated_at: diary.updated_at || "",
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
