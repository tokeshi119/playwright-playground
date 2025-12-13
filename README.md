# Playwright 学習プロジェクト

このプロジェクトは、**Playwright** と **Page Object Pattern** を使用したブラウザ自動化を学習するためのプロジェクトです。

## 📚 学習目標

1. **Chrome起動とCDP接続** - chrome-launcher で Chrome を起動し、playwright-core で CDP 経由で接続
2. **Page Object Pattern** - ページ操作をクラスにカプセル化するデザインパターン
3. **Locator の使い方** - 要素の取得と操作
4. **待機処理** - 適切なタイミングでの処理実行
5. **シナリオ作成** - 複数ページを跨いだワークフローの実装

## 🚀 セットアップ

### 前提条件

- Node.js v18 以上
- Google Chrome がインストールされていること

### インストール

```bash
cd playwright-learning
npm install
```

## 📁 プロジェクト構成

```
playwright-learning/
├── src/
│   ├── core/                      # コアモジュール
│   │   ├── launchChrome.ts        # Chrome起動
│   │   └── browserConnection.ts   # CDP接続、タブ管理
│   ├── page-objects/              # Page Objectパターン実装
│   │   ├── GoogleSearchPage.ts    # Google検索ページ
│   │   ├── GoogleSearchResultPage.ts # 検索結果ページ
│   │   ├── WikipediaSearchPage.ts # Wikipedia検索ページ
│   │   ├── WikipediaSearchResultPage.ts # Wikipedia検索結果ページ
│   │   └── SampleLoginPage.ts     # ログインページサンプル
│   ├── scenarios/                 # シナリオ（ワークフロー）
│   │   ├── searchGoogle.ts        # Google検索シナリオ
│   │   ├── searchWiipedia.ts      # Wikipedia検索シナリオ
│   │   └── loginScenario.ts       # ログインシナリオ
│   ├── utils/                     # ユーティリティ
│   │   └── waitUtils.ts           # 待機処理
│   └── index.ts                   # エントリーポイント
├── package.json
├── tsconfig.json
└── README.md
```

## 🎮 シナリオの実行

### Google検索シナリオ

```bash
npm run scenario:google
```

または、検索キーワードを指定:

```bash
npm run scenario:google "TypeScript tutorial"
```

### Wikipedia検索シナリオ

```bash
npm run scenario:wikipedia
```

または、検索キーワードを指定:

```bash
npm run scenario:wikipedia "Playwright"
```

### ログインシナリオ

```bash
npm run scenario:login
```

練習用サイト（https://the-internet.herokuapp.com/login）を使用します。

## 📖 学習ガイド

### 1. Chrome起動とCDP接続

`src/core/` ディレクトリを参照してください。

**ポイント:**
- `chrome-launcher` で Chrome をリモートデバッグモードで起動
- `playwright-core` の `connectOverCDP()` で接続
- ポート 9222 がデフォルト

```typescript
// Chrome起動
const chrome = await launchChrome({ startingUrl: "https://google.com" });

// CDP接続
const browser = await fetchBrowserInstance();
const page = getFirstTab(browser);
```

### 2. Page Object Pattern

`src/page-objects/` ディレクトリを参照してください。

**ポイント:**
- 各ページを1つのクラスで表現
- Locator取得メソッド（`get〜`）と操作メソッドを分離
- 静的メソッドを使用（インスタンス不要）

```typescript
export class GoogleSearchPage {
    // Locator取得
    static getSearchInput(page: Page): Locator {
        return page.getByRole("combobox", { name: "検索" });
    }
    
    // 操作
    static async inputSearchQuery(page: Page, query: string): Promise<void> {
        await this.getSearchInput(page).fill(query);
    }
}
```

### 3. シナリオ作成

`src/scenarios/` ディレクトリを参照してください。

**ポイント:**
- Page Object を組み合わせてワークフローを構築
- 適切なエラーハンドリング
- ログ出力で進行状況を可視化

```typescript
const executeScenario = async () => {
    const chrome = await launchChrome({ startingUrl: "https://google.com" });
    try {
        const browser = await fetchBrowserInstance();
        const page = getFirstTab(browser);
        
        await GoogleSearchPage.waitForOpenPage(page);
        await GoogleSearchPage.inputSearchQuery(page, "Playwright");
        await GoogleSearchPage.submitSearch(page);
        
        await GoogleSearchResultPage.waitForSearchResults(page);
    } finally {
        chrome.kill();
    }
};
```

## 🔧 主要な Playwright API

### Locator の取得方法

```typescript
// ロールベース（推奨）
page.getByRole("button", { name: "送信" })
page.getByRole("textbox", { name: "メールアドレス" })

// テキストベース
page.getByText("ログイン")
page.getByLabel("パスワード")

// CSSセレクタ
page.locator("#username")
page.locator(".submit-button")

// 複合
page.locator("form").getByRole("button")
```

### 要素の操作

```typescript
// クリック
await locator.click();

// 入力
await locator.fill("テキスト");

// 値の取得
const value = await locator.inputValue();
const text = await locator.textContent();

// 表示確認
const isVisible = await locator.isVisible();
```

### 待機処理

```typescript
// URL待機
await page.waitForURL(/.*\/dashboard.*/);

// 要素待機
await locator.waitFor({ state: "visible", timeout: 10000 });

// 固定時間待機（非推奨だが必要な場合）
await page.waitForTimeout(1000);
```

## 🎯 練習課題

### 課題1: Wikipedia検索 ✅ (実装済み)
1. `src/page-objects/WikipediaSearchPage.ts` - WikipediaページのPage Object
2. `src/scenarios/searchWiipedia.ts` - Wikipedia検索シナリオ

実行:
```bash
npm run scenario:wikipedia
```

### 課題2: フォーム入力
複数のフィールドを持つフォームを操作する Page Object を作成してみましょう。

### 課題3: 複数ページ遷移
複数のページを遷移しながらデータを収集するシナリオを実装してみましょう。

## 📚 参考リンク

- [Playwright 公式ドキュメント](https://playwright.dev/docs/intro)
- [Page Object Model パターン](https://playwright.dev/docs/pom)
- [Locators ガイド](https://playwright.dev/docs/locators)

## ⚠️ 注意事項

- このプロジェクトは学習目的です
- 実際のサービスへの自動アクセスは利用規約を確認してください
- reCAPTCHA などの保護機能がある場合は自動化が制限されます

## 🔄 元プロジェクトとの関係

このプロジェクトは `LineRPAGUI` プロジェクトの Playwright 自動化パターンを学習用に簡略化したものです。

元プロジェクトの参考ファイル:
- `electron/library/rpa/launchChrome.ts` - Chrome起動
- `electron/library/utility/rpa_utility.ts` - ユーティリティ
- `electron/library/page_object/**/*.ts` - Page Object
- `electron/library/rpa/**/*.ts` - シナリオ

