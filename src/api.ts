import { requestUrl } from "obsidian";
import type { Diary, DiariesResponse, NikkaSettings } from "./types";

export interface FetchDiariesOptions {
  limit?: number;
  offset?: number;
  from?: string;
  to?: string;
  includeTags?: boolean;
}

export class NikkaApi {
  constructor(private settings: NikkaSettings) {}

  async fetchDiaries(options: FetchDiariesOptions = {}): Promise<Diary[]> {
    const params = new URLSearchParams();

    if (options.limit !== undefined) {
      params.set("limit", String(options.limit));
    }
    if (options.offset !== undefined) {
      params.set("offset", String(options.offset));
    }
    if (options.from) {
      params.set("from", options.from);
    }
    if (options.to) {
      params.set("to", options.to);
    }
    if (options.includeTags !== undefined) {
      params.set("include_tags", String(options.includeTags));
    }

    const url = `${this.settings.apiUrl}/api/v1/diaries?${params.toString()}`;

    const response = await requestUrl({
      url,
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.settings.apiKey}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 401) {
      throw new Error("認証エラー: APIキーが無効です");
    }

    if (response.status !== 200) {
      throw new Error(`APIエラー: ${response.status}`);
    }

    const json = response.json;

    // レスポンス構造: { data: [...], pagination: {...} }
    if (json && Array.isArray(json.data)) {
      return json.data;
    }

    return [];
  }
}
