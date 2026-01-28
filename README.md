# Nikka Diary Sync

nikka.yukyu.net の日記をObsidianに同期するプラグイン

## インストール

1. このリポジトリをcloneまたはダウンロード
2. `npm install && npm run build` を実行
3. `main.js`, `manifest.json` を Obsidian vault の `.obsidian/plugins/nikka-sync/` にコピー
4. Obsidianの設定 → コミュニティプラグイン → Nikka Diary Sync を有効化

## 設定

| 項目 | 説明 |
|------|------|
| API Key | nikka.yukyu.net のAPIキー（sk-xxx形式） |
| API URL | APIのベースURL（開発時: http://localhost:3000） |
| 保存先フォルダ | 日記を保存するフォルダパス（デフォルト: diaries） |
| ファイル名テンプレート | ファイル名のテンプレート（デフォルト: {{date}}.md） |
| 起動時に自動同期 | Obsidian起動時に自動で同期 |
| タグを含める | タグ情報を取得するか |

## テンプレート変数

ファイル内容・ファイル名で使用可能な変数:

| 変数 | 説明 |
|------|------|
| `{{title}}` | 日記タイトル |
| `{{content}}` | 本文 |
| `{{date}}` | 日付（YYYY-MM-DD形式） |
| `{{tags}}` | タグ（カンマ区切り） |
| `{{tags:list}}` | タグ（Obsidianリスト形式） |
| `{{created_at}}` | 作成日時 |
| `{{updated_at}}` | 更新日時 |

## デフォルトテンプレート

```markdown
---
title: "{{title}}"
date: {{date}}
tags: [{{tags}}]
---

# {{title}}

{{content}}
```

## コマンド

- **日記を同期**: 新しい日記のみを同期（既存ファイルはスキップ）
- **日記を強制同期**: 既存ファイルも上書き

## 開発

```bash
# 依存関係インストール
npm install

# 開発モード（watchモード）
npm run dev

# ビルド
npm run build

# テスト
npm run test
```
