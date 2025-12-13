import { Locator, Page } from "playwright-core";
import { WAIT_CONFIG } from "../utils/waitUtils.js";

/**
 * Wikipedia検索結果ページの Page Object
 * 
 * Wikipedia検索後の結果ページを操作するためのクラスです。
 * 
 * @example
 * ```typescript
 * await WikipediaSearchResultPage.waitForSearchResults(page);
 * const titles = await WikipediaSearchResultPage.getSearchResultTitles(page);
 * await WikipediaSearchResultPage.clickSearchResultByTitle(page, "Playwright (software)");
 * ```
 */
export class WikipediaSearchResultPage {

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
        await page.locator(".mw-search-results").waitFor({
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
        return page.locator(".mw-search-results .mw-search-result-heading a");
    }

    /**
     * 特定のタイトルを持つ検索結果リンクを取得する
     * 
     * @param page - Pageインスタンス
     * @param title - 検索するタイトル（部分一致）
     * @returns 該当する検索結果リンクのLocator
     */
    static getSearchResultLinkByTitle(page: Page, title: string): Locator {
        return page.locator(".mw-search-results .mw-search-result-heading a", {
            hasText: title,
        });
    }

    // ========================================
    // 情報取得メソッド
    // ========================================

    /**
     * 検索結果の件数を取得する
     * 
     * @param page - Pageインスタンス
     * @returns 検索結果の件数
     */
    static async getSearchResultCount(page: Page): Promise<number> {
        const links = this.getSearchResultLinks(page);
        return await links.count();
    }

    /**
     * 検索結果のタイトル一覧を取得する
     * 
     * @param page - Pageインスタンス
     * @returns タイトルの配列
     */
    static async getSearchResultTitles(page: Page): Promise<string[]> {
        const links = this.getSearchResultLinks(page);
        const count = await links.count();
        const titles: string[] = [];

        for (let i = 0; i < count; i++) {
            const title = await links.nth(i).textContent();
            if (title) {
                titles.push(title.trim());
            }
        }

        return titles;
    }

    // ========================================
    // アクションメソッド
    // ========================================

    /**
     * 特定のタイトルを持つ検索結果をクリックする
     * 
     * @param page - Pageインスタンス
     * @param title - クリックする検索結果のタイトル（部分一致）
     */
    static async clickSearchResultByTitle(page: Page, title: string): Promise<void> {
        const link = this.getSearchResultLinkByTitle(page, title);
        await link.waitFor({ state: "visible", timeout: WAIT_CONFIG.ELEMENT_TIMEOUT });
        await link.click();
    }

    /**
     * 指定したインデックスの検索結果をクリックする
     * 
     * @param page - Pageインスタンス
     * @param index - クリックする検索結果のインデックス（0始まり）
     */
    static async clickSearchResultByIndex(page: Page, index: number): Promise<void> {
        const links = this.getSearchResultLinks(page);
        await links.nth(index).click();
    }
}


