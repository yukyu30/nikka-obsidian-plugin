export interface Diary {
  id: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
  created_at: string;
  updated_at: string;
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
