import { Locator, Page } from "playwright-core";
import { WAIT_CONFIG } from "../utils/waitUtils.js";

/**
 * Google検索ページの Page Object
 * 
 * Page Object Pattern の実装例です。
 * - 各メソッドは static で定義（インスタンス不要）
 * - Locator取得と操作を分離
 * - 適切な待機処理を含む
 * 
 * @example
 * ```typescript
 * await GoogleSearchPage.waitForOpenPage(page);
 * await GoogleSearchPage.inputSearchQuery(page, "Playwright tutorial");
 * await GoogleSearchPage.clickSearchButton(page);
 * ```
 */
export class GoogleSearchPage {
    // ========================================
    // URL定義
    // ========================================
    
    /** Google検索のベースURL */
    static readonly BASE_URL = "https://www.google.com";
    
    // ========================================
    // ページ待機
    // ========================================
    
    /**
     * ページが開くまで待機する
     * 
     * URLパターンでページの読み込み完了を判定します。
     * 
     * @param page - Pageインスタンス
     * @param timeout - タイムアウト時間（ミリ秒）
     */
    static async waitForOpenPage(
        page: Page, 
        timeout: number = WAIT_CONFIG.ELEMENT_TIMEOUT
    ): Promise<void> {
        await page.waitForURL(/https:\/\/(www\.)?google\.(com|co\.jp).*/, {
            timeout,
        });
    }
    
    // ========================================
    // Locator取得メソッド（get〜）
    // ========================================
    
    /**
     * 検索入力フィールドを取得する
     * 
     * @param page - Pageインスタンス
     * @returns 検索入力のLocator
     */
    static getSearchInput(page: Page): Locator {
        // aria-label属性を使用して検索ボックスを特定
        return page.getByRole("combobox", { name: "検索" });
    }
    
    /**
     * 検索入力フィールドを取得する（英語版フォールバック）
     * 
     * @param page - Pageインスタンス
     * @returns 検索入力のLocator
     */
    static getSearchInputEn(page: Page): Locator {
        return page.getByRole("combobox", { name: "Search" });
    }
    
    /**
     * 「Google検索」ボタンを取得する
     * 
     * @param page - Pageインスタンス
     * @returns ボタンのLocator
     */
    static getSearchButton(page: Page): Locator {
        return page.getByRole("button", { name: "Google 検索" }).first();
    }
    
    /**
     * 「Google検索」ボタンを取得する（英語版フォールバック）
     * 
     * @param page - Pageインスタンス
     * @returns ボタンのLocator
     */
    static getSearchButtonEn(page: Page): Locator {
        return page.getByRole("button", { name: "Google Search" }).first();
    }
    
    /**
     * 「I'm Feeling Lucky」ボタンを取得する
     * 
     * @param page - Pageインスタンス
     * @returns ボタンのLocator
     */
    static getLuckyButton(page: Page): Locator {
        return page.getByRole("button", { name: "I'm Feeling Lucky" });
    }
    
    // ========================================
    // 操作メソッド
    // ========================================
    
    /**
     * 検索クエリを入力する
     * 
     * @param page - Pageインスタンス
     * @param query - 検索キーワード
     */
    static async inputSearchQuery(page: Page, query: string): Promise<void> {
        // 日本語版を試し、失敗したら英語版を使用
        let searchInput = this.getSearchInput(page);
        
        if (!(await searchInput.isVisible().catch(() => false))) {
            searchInput = this.getSearchInputEn(page);
        }
        
        await searchInput.click();
        await searchInput.fill(query);
    }
    
    /**
     * 検索を実行する（Enterキー）
     * 
     * @param page - Pageインスタンス
     */
    static async submitSearch(page: Page): Promise<void> {
        await page.keyboard.press("Enter");
    }
    
    /**
     * 検索ボタンをクリックして検索を実行する
     * 
     * @param page - Pageインスタンス
     */
    static async clickSearchButton(page: Page): Promise<void> {
        let searchButton = this.getSearchButton(page);
        
        if (!(await searchButton.isVisible().catch(() => false))) {
            searchButton = this.getSearchButtonEn(page);
        }
        
        await searchButton.click();
    }
    
    /**
     * Google検索ページに移動する
     * 
     * @param page - Pageインスタンス
     */
    static async navigateToGoogle(page: Page): Promise<void> {
        await page.goto(this.BASE_URL);
        await this.waitForOpenPage(page);
    }
}

