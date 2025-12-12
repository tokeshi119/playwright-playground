import { Locator, Page } from "playwright-core";
import { WAIT_CONFIG } from "../utils/waitUtils.js";

/**
 * Google検索結果ページの Page Object
 * 
 * 検索実行後の結果ページを操作するためのクラスです。
 * 
 * @example
 * ```typescript
 * await GoogleSearchResultPage.waitForSearchResults(page);
 * const resultCount = await GoogleSearchResultPage.getSearchResultCount(page);
 * console.log(`検索結果: ${resultCount}件`);
 * ```
 */
export class GoogleSearchResultPage {
    // ========================================
    // ページ待機
    // ========================================
    
    /**
     * 検索結果が表示されるまで待機する
     * 
     * @param page - Pageインスタンス
     * @param timeout - タイムアウト時間（ミリ秒）
     */
    static async waitForSearchResults(
        page: Page,
        timeout: number = WAIT_CONFIG.ELEMENT_TIMEOUT
    ): Promise<void> {
        // 検索結果のコンテナが表示されるまで待機
        await page.locator("#search").waitFor({
            state: "visible",
            timeout,
        });
    }
    
    // ========================================
    // Locator取得メソッド
    // ========================================
    
    /**
     * 検索結果のリンク一覧を取得する
     * 
     * @param page - Pageインスタンス
     * @returns 検索結果リンクのLocator
     */
    static getSearchResultLinks(page: Page): Locator {
        return page.locator("#search a h3");
    }
    
    /**
     * 最初の検索結果を取得する
     * 
     * @param page - Pageインスタンス
     * @returns 最初の検索結果のLocator
     */
    static getFirstSearchResult(page: Page): Locator {
        return this.getSearchResultLinks(page).first();
    }
    
    /**
     * 検索統計情報（約X件）を取得する
     * 
     * @param page - Pageインスタンス
     * @returns 統計情報のLocator
     */
    static getResultStats(page: Page): Locator {
        return page.locator("#result-stats");
    }
    
    /**
     * 「次へ」ボタンを取得する
     * 
     * @param page - Pageインスタンス
     * @returns 次ページボタンのLocator
     */
    static getNextPageButton(page: Page): Locator {
        return page.getByRole("link", { name: "次へ" });
    }
    
    // ========================================
    // 情報取得メソッド
    // ========================================
    
    /**
     * 検索結果の件数を取得する
     * 
     * @param page - Pageインスタンス
     * @returns 表示されている検索結果の数
     */
    static async getSearchResultCount(page: Page): Promise<number> {
        return await this.getSearchResultLinks(page).count();
    }
    
    /**
     * 検索結果のタイトル一覧を取得する
     * 
     * @param page - Pageインスタンス
     * @returns タイトルの配列
     */
    static async getSearchResultTitles(page: Page): Promise<string[]> {
        const titles: string[] = [];
        const results = this.getSearchResultLinks(page);
        const count = await results.count();
        
        for (let i = 0; i < count; i++) {
            const title = await results.nth(i).textContent();
            if (title) {
                titles.push(title);
            }
        }
        
        return titles;
    }
    
    // ========================================
    // 操作メソッド
    // ========================================
    
    /**
     * 最初の検索結果をクリックする
     * 
     * @param page - Pageインスタンス
     */
    static async clickFirstResult(page: Page): Promise<void> {
        await this.getFirstSearchResult(page).click();
    }
    
    /**
     * N番目の検索結果をクリックする
     * 
     * @param page - Pageインスタンス
     * @param index - 0始まりのインデックス
     */
    static async clickResultByIndex(page: Page, index: number): Promise<void> {
        await this.getSearchResultLinks(page).nth(index).click();
    }
    
    /**
     * 次のページへ移動する
     * 
     * @param page - Pageインスタンス
     */
    static async goToNextPage(page: Page): Promise<void> {
        await this.getNextPageButton(page).click();
        await this.waitForSearchResults(page);
    }
}

