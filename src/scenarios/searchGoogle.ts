/**
 * Google検索シナリオ
 * 
 * このファイルは、Playwright + Page Object Pattern を使った
 * 自動化シナリオの実装例です。
 * 
 * 実行方法:
 * ```bash
 * npm run scenario:google
 * ```
 */

import { Browser, Page } from "playwright-core";
import { launchChrome } from "../core/launchChrome.js";
import { fetchBrowserInstance, getFirstTab } from "../core/browserConnection.js";
import { GoogleSearchPage } from "../page-objects/GoogleSearchPage.js";
import { GoogleSearchResultPage } from "../page-objects/GoogleSearchResultPage.js";
import { sleep } from "../utils/waitUtils.js";

/**
 * Google検索を実行するシナリオ
 * 
 * @param searchQuery - 検索キーワード
 */
const executeGoogleSearchScenario = async (searchQuery: string): Promise<void> => {
    console.log("========================================");
    console.log("Google検索シナリオを開始します");
    console.log(`検索キーワード: ${searchQuery}`);
    console.log("========================================\n");

    // Step 1: Chromeを起動
    console.log("Step 1: Chromeを起動中...");
    const chrome = await launchChrome({
        startingUrl: GoogleSearchPage.BASE_URL,
    });
    
    if (!chrome.pid) {
        throw new Error("Chromeが既に起動しています。既存のChromeを閉じてから再実行してください。");
    }
    console.log(`✓ Chrome起動完了 (PID: ${chrome.pid})\n`);

    try {
        // Step 2: ブラウザに接続
        console.log("Step 2: ブラウザに接続中...");
        // CDPの準備ができるまで少し待機
        await sleep(2000);
        const browser: Browser = await fetchBrowserInstance();
        const page: Page = getFirstTab(browser);
        console.log("✓ ブラウザ接続完了\n");

        // Step 3: Googleページの読み込みを待機
        console.log("Step 3: Googleページの読み込みを待機中...");
        await GoogleSearchPage.waitForOpenPage(page);
        console.log("✓ ページ読み込み完了\n");

        // Step 4: 検索キーワードを入力
        console.log("Step 4: 検索キーワードを入力中...");
        await GoogleSearchPage.inputSearchQuery(page, searchQuery);
        console.log(`✓ 入力完了: "${searchQuery}"\n`);

        // Step 5: 検索を実行
        console.log("Step 5: 検索を実行中...");
        await GoogleSearchPage.submitSearch(page);
        console.log("✓ 検索実行完了\n");

        // Step 6: 検索結果を待機
        console.log("Step 6: 検索結果を待機中...");
        await GoogleSearchResultPage.waitForSearchResults(page);
        console.log("✓ 検索結果表示完了\n");

        // Step 7: 検索結果を取得
        console.log("Step 7: 検索結果を取得中...");
        const resultCount = await GoogleSearchResultPage.getSearchResultCount(page);
        const titles = await GoogleSearchResultPage.getSearchResultTitles(page);
        
        console.log(`✓ 検索結果: ${resultCount}件\n`);
        console.log("--- 検索結果タイトル ---");
        titles.slice(0, 5).forEach((title, index) => {
            console.log(`${index + 1}. ${title}`);
        });
        console.log("------------------------\n");

        // 結果を確認する時間を設ける
        console.log("結果を確認してください。10秒後にChromeを終了します...");
        await sleep(10000);

    } finally {
        // Chromeを終了
        console.log("\nChromeを終了します...");
        chrome.kill();
        console.log("✓ 終了完了");
    }

    console.log("\n========================================");
    console.log("シナリオが正常に完了しました！");
    console.log("========================================");
};

// メイン実行
const main = async (): Promise<void> => {
    try {
        // 検索キーワードをコマンドライン引数から取得、なければデフォルト値
        const searchQuery = process.argv[2] || "Playwright automation tutorial";
        await executeGoogleSearchScenario(searchQuery);
    } catch (error) {
        console.error("\n❌ エラーが発生しました:");
        console.error(error);
        process.exit(1);
    }
};

main();

