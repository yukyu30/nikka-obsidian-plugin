export interface Diary {
  id: string;
  title: string;
  content: string;
  tags?: string[];
  score?: number | null;
  score_reason?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface NikkaSettings {
  apiKey: string;
  apiUrl: string;
  saveFolder: string;
  template: string;
  filenameTemplate: string;
  autoSyncOnStartup: boolean;
  includeTags: boolean;
}

export const DEFAULT_SETTINGS: NikkaSettings = {
  apiKey: "",
  apiUrl: "https://nikka.yukyu.net",
  saveFolder: "diaries",
  template: `---
title: "{{title}}"
date: {{date}}
tags: [{{tags}}]
---

# {{title}}

{{content}}
`,
  filenameTemplate: "{{date}}.md",
  autoSyncOnStartup: true,
  includeTags: true,
};

export interface DiariesResponse {
  diaries: Diary[];
  total: number;
  limit: number;
  offset: number;
}
