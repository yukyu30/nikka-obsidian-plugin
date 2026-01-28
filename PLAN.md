# nikka-obsidian-plugin 実装計画

## 概要
nikka.yukyu.net（開発時: localhost:3000）のAPIから日記を取得し、Obsidianに同期するプラグイン

## 機能要件
1. **日記取得**: GET /api/v1/diaries から日記一覧を取得
2. **保存先設定**: 日記を保存するフォルダを指定可能
3. **テンプレート対応**: {{変数}}形式でカスタマイズ可能
4. **同期トリガー**: 手動コマンド + 起動時自動同期

## テンプレート変数（想定）
- `{{title}}` - 日記タイトル
- `{{content}}` - 本文
- `{{date}}` - 日付
- `{{tags}}` - タグ（カンマ区切り or リスト形式）
- `{{created_at}}` - 作成日時
- `{{updated_at}}` - 更新日時

## ファイル構成
```
nikka-obsidian-plugin/
├── manifest.json          # プラグインメタデータ
├── package.json           # 依存関係
├── tsconfig.json          # TypeScript設定
├── esbuild.config.mjs     # ビルド設定
├── src/
│   ├── main.ts            # メインエントリ
│   ├── settings.ts        # 設定画面
│   ├── api.ts             # API通信
│   └── template.ts        # テンプレート処理
└── styles.css             # スタイル（必要に応じて）
```

## 設定項目
1. **API Key**: 認証トークン
2. **API URL**: エンドポイント（デフォルト: https://nikka.yukyu.net）
3. **Save Folder**: 保存先フォルダ（デフォルト: diaries）
4. **Template**: ファイル内容のテンプレート
5. **Filename Template**: ファイル名のテンプレート（デフォルト: {{date}}.md）
6. **Auto Sync on Startup**: 起動時自動同期のON/OFF
7. **Include Tags**: タグを含めるかどうか

## 実装ステップ

### Step 1: プロジェクト初期化
- [ ] package.json作成
- [ ] tsconfig.json作成
- [ ] manifest.json作成
- [ ] esbuild.config.mjs作成

### Step 2: 設定機能
- [ ] settings.ts - 設定インターフェース定義
- [ ] 設定タブUI実装

### Step 3: API通信
- [ ] api.ts - 日記取得関数
- [ ] 認証ヘッダー処理
- [ ] エラーハンドリング

### Step 4: テンプレート処理
- [ ] template.ts - 変数置換ロジック
- [ ] デフォルトテンプレート定義

### Step 5: メイン機能
- [ ] main.ts - プラグインクラス
- [ ] コマンド登録（手動同期）
- [ ] 起動時同期処理
- [ ] ファイル保存ロジック

### Step 6: テスト
- [ ] ローカル開発サーバーで動作確認
