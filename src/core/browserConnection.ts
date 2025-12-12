import { Browser, Page, BrowserContext } from "playwright-core";
import { createRequire } from "node:module";

// playwright-coreをCommonJS形式でインポート（ESM環境での互換性のため）
const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");

/**
 * CDP（Chrome DevTools Protocol）の設定
 */
const CDP_CONFIG = {
    HOST: "http://localhost",
    PORT: "9222",
    URI: "/json/version",
} as const;

/**
 * CDPバージョン情報のレスポンス型
 */
interface CDPVersionResponse {
    webSocketDebuggerUrl: string;
    "Browser": string;
    "Protocol-Version": string;
    "User-Agent": string;
    "V8-Version": string;
    "WebKit-Version": string;
}

/**
 * Chrome DevTools Protocol のバージョン情報を取得する
 * 
 * CDPエンドポイント（http://localhost:9222/json/version）にアクセスして、
 * WebSocket接続用のURLなどの情報を取得します。
 * 
 * @returns CDPバージョン情報
 * @throws Chromeが起動していない場合やポートが異なる場合はエラー
 */
export const fetchChromeDevToolsData = async (): Promise<CDPVersionResponse> => {
    const url = `${CDP_CONFIG.HOST}:${CDP_CONFIG.PORT}${CDP_CONFIG.URI}`;
    
    try {
        const response: Response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error("CDP接続エラー:", error);
        throw new Error(
            "Chromeに接続できません。chrome-launcherでChromeが起動していることを確認してください。"
        );
    }
};

/**
 * 起動中のChromeブラウザに接続してBrowserインスタンスを取得する
 * 
 * CDP経由でPlaywrightをChromeに接続します。
 * これにより、既に起動しているブラウザを操作できます。
 * 
 * @returns Playwright の Browser インスタンス
 * 
 * @example
 * ```typescript
 * const browser = await fetchBrowserInstance();
 * const page = browser.contexts()[0].pages()[0];
 * await page.goto("https://example.com");
 * ```
 */
export const fetchBrowserInstance = async (): Promise<Browser> => {
    const cdpData = await fetchChromeDevToolsData();
    
    // CDP WebSocket URLを使用してPlaywrightを接続
    return await chromium.connectOverCDP(cdpData.webSocketDebuggerUrl);
};

/**
 * ブラウザの最初のタブ（ページ）を取得する
 * 
 * @param browser - Browserインスタンス
 * @returns 最初のページ
 */
export const getFirstTab = (browser: Browser): Page => {
    const contexts: BrowserContext[] = browser.contexts();
    
    if (contexts.length === 0) {
        throw new Error("ブラウザコンテキストが見つかりません");
    }
    
    const pages: Page[] = contexts[0].pages();
    
    if (pages.length === 0) {
        throw new Error("開いているタブがありません");
    }
    
    return pages[0];
};

/**
 * ブラウザの最新（最後の）タブを取得する
 * 
 * @param browser - Browserインスタンス
 * @returns 最後に開かれたページ
 */
export const getLatestTab = (browser: Browser): Page => {
    const pages: Page[] = browser.contexts()[0].pages();
    return pages[pages.length - 1];
};

/**
 * 新しいタブを開く
 * 
 * @param browser - Browserインスタンス
 * @returns 新しく開いたページ
 */
export const openNewTab = async (browser: Browser): Promise<Page> => {
    const context: BrowserContext = browser.contexts()[0];
    return await context.newPage();
};

/**
 * 最初のタブ以外をすべて閉じる
 * 
 * @param browser - Browserインスタンス
 */
export const closeTabsExceptFirst = async (browser: Browser): Promise<void> => {
    const context: BrowserContext = browser.contexts()[0];
    const pages: Page[] = context.pages();
    
    // 2個目以降のタブを閉じる
    for (let i = 1; i < pages.length; i++) {
        await pages[i].close();
    }
};

