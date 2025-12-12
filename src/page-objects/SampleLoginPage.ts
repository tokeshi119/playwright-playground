import { Locator, Page } from "playwright-core";
import { WAIT_CONFIG, retryCondition } from "../utils/waitUtils.js";

/**
 * サンプルログインページの Page Object
 * 
 * これは仮想のログインページを操作するための Page Object サンプルです。
 * 実際のプロジェクト（LineRPAGUI）の LoginPage.ts と同様のパターンを使用しています。
 * 
 * 実際に動作させる場合は、練習用サイト（例: https://the-internet.herokuapp.com/login）
 * などに合わせてセレクタを調整してください。
 * 
 * @example
 * ```typescript
 * await SampleLoginPage.waitForOpenPage(page);
 * await SampleLoginPage.inputEmail(page, "user@example.com");
 * await SampleLoginPage.inputPassword(page, "password123");
 * await SampleLoginPage.clickLoginButton(page);
 * ```
 */
export class SampleLoginPage {
    // ========================================
    // URL定義
    // ========================================
    
    /** ログインページのURL（例として Heroku の練習サイトを使用） */
    static readonly LOGIN_URL = "https://the-internet.herokuapp.com/login";
    
    // ========================================
    // ページ待機
    // ========================================
    
    /**
     * ログインページが表示されるまで待機する
     * 
     * URLパターンマッチングを使用してページ遷移を検知します。
     * 
     * @param page - Pageインスタンス
     * @param timeout - タイムアウト時間（ミリ秒）
     */
    static async waitForOpenPage(
        page: Page,
        timeout: number = WAIT_CONFIG.ELEMENT_TIMEOUT
    ): Promise<void> {
        await page.waitForURL(/.*\/login.*/, {
            timeout,
        });
    }
    
    /**
     * ログイン成功後のページを待機する
     * 
     * @param page - Pageインスタンス
     * @param timeout - タイムアウト時間（ミリ秒）
     */
    static async waitForLoginSuccess(
        page: Page,
        timeout: number = WAIT_CONFIG.ELEMENT_TIMEOUT
    ): Promise<void> {
        await page.waitForURL(/.*\/secure.*/, {
            timeout,
        });
    }
    
    // ========================================
    // Locator取得メソッド
    // ========================================
    
    /**
     * ユーザー名入力フィールドを取得する
     * 
     * @param page - Pageインスタンス
     * @returns ユーザー名入力のLocator
     */
    static getUsernameInput(page: Page): Locator {
        return page.locator("#username");
    }
    
    /**
     * パスワード入力フィールドを取得する
     * 
     * @param page - Pageインスタンス
     * @returns パスワード入力のLocator
     */
    static getPasswordInput(page: Page): Locator {
        return page.locator("#password");
    }
    
    /**
     * ログインボタンを取得する
     * 
     * @param page - Pageインスタンス
     * @returns ログインボタンのLocator
     */
    static getLoginButton(page: Page): Locator {
        return page.getByRole("button", { name: "Login" });
    }
    
    /**
     * エラーメッセージを取得する
     * 
     * @param page - Pageインスタンス
     * @returns エラーメッセージのLocator
     */
    static getErrorMessage(page: Page): Locator {
        return page.locator("#flash.error");
    }
    
    /**
     * 成功メッセージを取得する
     * 
     * @param page - Pageインスタンス
     * @returns 成功メッセージのLocator
     */
    static getSuccessMessage(page: Page): Locator {
        return page.locator("#flash.success");
    }
    
    // ========================================
    // 入力メソッド
    // ========================================
    
    /**
     * ユーザー名を入力する
     * 
     * リトライ処理を含み、入力が確実に完了したことを確認します。
     * 
     * @param page - Pageインスタンス
     * @param username - ユーザー名
     */
    static async inputUsername(page: Page, username: string): Promise<void> {
        const usernameInput = this.getUsernameInput(page);
        await usernameInput.click();
        await usernameInput.fill(username);
        
        // 入力が完了したことを確認（リトライ付き）
        await retryCondition(
            async () => (await usernameInput.inputValue()) === username
        );
    }
    
    /**
     * パスワードを入力する
     * 
     * @param page - Pageインスタンス
     * @param password - パスワード
     */
    static async inputPassword(page: Page, password: string): Promise<void> {
        const passwordInput = this.getPasswordInput(page);
        await passwordInput.click();
        await passwordInput.fill(password);
        
        // 入力が完了したことを確認（リトライ付き）
        await retryCondition(
            async () => (await passwordInput.inputValue()) === password
        );
    }
    
    // ========================================
    // 操作メソッド
    // ========================================
    
    /**
     * ログインボタンをクリックする
     * 
     * @param page - Pageインスタンス
     */
    static async clickLoginButton(page: Page): Promise<void> {
        await this.getLoginButton(page).click();
    }
    
    /**
     * ログイン処理を実行する（入力からボタンクリックまで）
     * 
     * @param page - Pageインスタンス
     * @param username - ユーザー名
     * @param password - パスワード
     */
    static async performLogin(
        page: Page,
        username: string,
        password: string
    ): Promise<void> {
        await this.inputUsername(page, username);
        await this.inputPassword(page, password);
        await this.clickLoginButton(page);
    }
    
    /**
     * ログインページに移動する
     * 
     * @param page - Pageインスタンス
     */
    static async navigateToLoginPage(page: Page): Promise<void> {
        await page.goto(this.LOGIN_URL);
        await this.waitForOpenPage(page);
    }
    
    // ========================================
    // 検証メソッド
    // ========================================
    
    /**
     * エラーメッセージが表示されているか確認する
     * 
     * @param page - Pageインスタンス
     * @returns エラーが表示されていればtrue
     */
    static async isErrorDisplayed(page: Page): Promise<boolean> {
        return await this.getErrorMessage(page).isVisible();
    }
    
    /**
     * 成功メッセージが表示されているか確認する
     * 
     * @param page - Pageインスタンス
     * @returns 成功メッセージが表示されていればtrue
     */
    static async isSuccessDisplayed(page: Page): Promise<boolean> {
        return await this.getSuccessMessage(page).isVisible();
    }
}

