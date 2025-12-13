/**
 * Wikipedia検索シナリオ
 * 
 * このファイルは、Playwright + Page Object Pattern を使った
 * Wikipedia検索の自動化シナリオです。
 * 
 * シナリオの流れ:
 * 1. Wikipediaのトップページにアクセス
 * 2. 検索キーワードを入力して検索
 * 3. 検索結果ページまたは記事ページの判定
 * 4. 検索結果ページの場合: 目的の記事（Playwright (software)）を選択
 * 5. 記事ページを表示
 * 
 * Note: Wikipediaは検索キーワードが記事タイトルと完全一致する場合、
 *       検索結果ページをスキップして直接記事ページに遷移します。
 * 
 * 実行方法:
 * ```bash
 * npm run scenario:wikipedia
 * ```
 */

import { Browser, Page } from "playwright-core";
import { launchChrome } from "../core/launchChrome.js";
import { fetchBrowserInstance, getFirstTab } from "../core/browserConnection.js";
import { WikipediaSearchPage } from "../page-objects/WikipediaSearchPage.js";
import { WikipediaSearchResultPage } from "../page-objects/WikipediaSearchResultPage.js";
import { sleep } from "../utils/waitUtils.js";

/**
 * Wikipedia検索を実行するシナリオ
 * 
 * @param searchQuery - 検索キーワード
 */
const executeWikipediaSearchScenario = async (searchQuery: string): Promise<void> => {
    console.log("========================================");
    console.log("Wikipedia検索シナリオを開始します");
    console.log(`検索キーワード: ${searchQuery}`);
    console.log("========================================\n");

    // Step 1: Chromeを起動
    console.log("Step 1: Chromeを起動中...");
    const chrome = await launchChrome({
        startingUrl: WikipediaSearchPage.BASE_URL,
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

        // Step 3: Wikipediaページの読み込みを待機
        console.log("Step 3: Wikipediaページの読み込みを待機中...");
        await WikipediaSearchPage.waitForOpenPage(page);
        console.log("✓ ページ読み込み完了\n");

        // Step 4: 検索キーワードを入力
        console.log("Step 4: 検索キーワードを入力中...");
        await WikipediaSearchPage.inputSearchQuery(page, searchQuery);
        console.log(`✓ 入力完了: "${searchQuery}"\n`);

        // Step 5: 検索を実行
        console.log("Step 5: 検索を実行中...");
        await WikipediaSearchPage.clickSearchButton(page);
        console.log("✓ 検索実行完了\n");

        // Step 6: ページの状態を確認（検索結果ページか記事ページか）
        console.log("Step 6: ページの状態を確認中...");
        await page.waitForLoadState("networkidle", { timeout: 10000 });
        
        // 検索結果ページが表示されているかチェック
        const isSearchResultPage = await page.locator(".mw-search-results").isVisible().catch(() => false);
        
        if (isSearchResultPage) {
            console.log("✓ 検索結果ページが表示されました\n");

            // Step 7: 検索結果を取得・表示
            console.log("Step 7: 検索結果を取得中...");
            const resultCount = await WikipediaSearchResultPage.getSearchResultCount(page);
            const titles = await WikipediaSearchResultPage.getSearchResultTitles(page);
            
            console.log(`✓ 検索結果: ${resultCount}件\n`);
            console.log("--- 検索結果タイトル ---");
            titles.slice(0, 5).forEach((title, index) => {
                console.log(`${index + 1}. ${title}`);
            });
            console.log("------------------------\n");

            // Step 8: 目的の記事（Playwright (software)）を選択
            console.log("Step 8: 「Playwright (software)」の記事を選択中...");
            await WikipediaSearchResultPage.clickSearchResultByTitle(page, "Playwright (software)");
            console.log("✓ 記事クリック完了\n");

            // Step 9: 記事ページの読み込みを待機
            console.log("Step 9: 記事ページの読み込みを待機中...");
            await page.waitForLoadState("networkidle", { timeout: 10000 });
            console.log("✓ 記事ページ読み込み完了\n");
        } else {
            console.log("✓ 直接記事ページに遷移しました（検索結果ページをスキップ）\n");
            console.log("📝 Note: 検索キーワードが記事タイトルと完全一致した場合、");
            console.log("   Wikipediaは検索結果ページをスキップします。\n");
        }

        // Step 10: 記事情報を表示
        console.log("Step 10: 記事情報を確認中...");
        const currentUrl = page.url();
        const pageTitle = await page.title();
        
        console.log(`✓ 記事ページ:`);
        console.log(`  URL: ${currentUrl}`);
        console.log(`  タイトル: ${pageTitle}\n`);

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
        // "Playwright" → 直接記事ページへ遷移
        // "Playwright software" → 検索結果ページが表示される
        const searchQuery = process.argv[2] || "Playwright software";
        await executeWikipediaSearchScenario(searchQuery);
    } catch (error) {
        console.error("\n❌ エラーが発生しました:");
        console.error(error);
        process.exit(1);
    }
};

main();

