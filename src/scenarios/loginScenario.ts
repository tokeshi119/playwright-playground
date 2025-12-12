/**
 * ログインシナリオ
 * 
 * このファイルは、Page Object Pattern を使った
 * ログイン自動化シナリオの実装例です。
 * 
 * 練習用サイト（https://the-internet.herokuapp.com/login）を使用します。
 * - 正しい認証情報: username="tomsmith", password="SuperSecretPassword!"
 * 
 * 実行方法:
 * ```bash
 * npm run scenario:login
 * ```
 */

import { Browser, Page } from "playwright-core";
import { launchChrome } from "../core/launchChrome.js";
import { fetchBrowserInstance, getFirstTab } from "../core/browserConnection.js";
import { SampleLoginPage } from "../page-objects/SampleLoginPage.js";
import { sleep } from "../utils/waitUtils.js";

/**
 * ログインシナリオを実行する
 * 
 * @param username - ユーザー名
 * @param password - パスワード
 */
const executeLoginScenario = async (
    username: string,
    password: string
): Promise<void> => {
    console.log("========================================");
    console.log("ログインシナリオを開始します");
    console.log(`ユーザー名: ${username}`);
    console.log("========================================\n");

    // Step 1: Chromeを起動
    console.log("Step 1: Chromeを起動中...");
    const chrome = await launchChrome({
        startingUrl: SampleLoginPage.LOGIN_URL,
    });
    
    if (!chrome.pid) {
        throw new Error("Chromeが既に起動しています。既存のChromeを閉じてから再実行してください。");
    }
    console.log(`✓ Chrome起動完了 (PID: ${chrome.pid})\n`);

    try {
        // Step 2: ブラウザに接続
        console.log("Step 2: ブラウザに接続中...");
        await sleep(2000);
        const browser: Browser = await fetchBrowserInstance();
        const page: Page = getFirstTab(browser);
        console.log("✓ ブラウザ接続完了\n");

        // Step 3: ログインページの読み込みを待機
        console.log("Step 3: ログインページの読み込みを待機中...");
        await SampleLoginPage.waitForOpenPage(page);
        console.log("✓ ページ読み込み完了\n");

        // Step 4: ユーザー名を入力
        console.log("Step 4: ユーザー名を入力中...");
        await SampleLoginPage.inputUsername(page, username);
        console.log(`✓ ユーザー名入力完了: "${username}"\n`);

        // Step 5: パスワードを入力
        console.log("Step 5: パスワードを入力中...");
        await SampleLoginPage.inputPassword(page, password);
        console.log("✓ パスワード入力完了\n");

        // Step 6: ログインボタンをクリック
        console.log("Step 6: ログインボタンをクリック中...");
        await SampleLoginPage.clickLoginButton(page);
        console.log("✓ ログインボタンクリック完了\n");

        // Step 7: 結果を確認
        console.log("Step 7: ログイン結果を確認中...");
        await sleep(1000);

        const isSuccess = await SampleLoginPage.isSuccessDisplayed(page);
        const isError = await SampleLoginPage.isErrorDisplayed(page);

        if (isSuccess) {
            console.log("✓ ログイン成功！\n");
            await SampleLoginPage.waitForLoginSuccess(page);
            console.log("✓ セキュアページへの遷移完了\n");
        } else if (isError) {
            console.log("✗ ログイン失敗（認証エラー）\n");
        } else {
            console.log("? ログイン結果が不明\n");
        }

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
        // 正しい認証情報（練習サイト用）
        const username = "tomsmith";
        const password = "SuperSecretPassword!";
        
        await executeLoginScenario(username, password);
    } catch (error) {
        console.error("\n❌ エラーが発生しました:");
        console.error(error);
        process.exit(1);
    }
};

main();

