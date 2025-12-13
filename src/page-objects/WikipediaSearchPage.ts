import { Locator, Page } from "playwright-core";
import { WAIT_CONFIG } from "../utils/waitUtils.js";


/**
 * Wikipedia検索ページの Page Object
 * 
 * Wikipediaの検索ページを操作するためのクラスです。
 * 
 * @example
 * ```typescript
 * await WikipediaSearchPage.waitForOpenPage(page);
 * await WikipediaSearchPage.inputSearchQuery(page, "Playwright");
 * await WikipediaSearchPage.clickSearchButton(page);
 * ```
 */
export class WikipediaSearchPage {

    // ========================================
    // URL定義
    // ========================================

    /** WikipediaのベースURL */
    static readonly BASE_URL = "https://www.wikipedia.org";

    // ========================================
    // ページ待機
    // ========================================

    /**
     * ページが開くまで待機する
     * 
     * @param page - Pageインスタンス
     * @param timeout - タイムアウト時間（ミリ秒）
     */
    static async waitForOpnePage(
        page: Page,
        timeout: number = WAIT_CONFIG.ELEMENT_TIMEOUT
    ): Promise<void> {
        await page.waitForURL(/https:\/\/(www\.)?wikipedia\.(com|co\.jp).*/, {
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
    static getSerchInput(page: Page): Locator {
        return page.getByRole("textbox", { name: "検索"});
    }


    /**
     * 「Wikipediaで検索」ボタンを取得する
     * 
     * @param page - Pageインスタンス
     * @returns ボタンのLocator
     */
    static getSearchButton(page: Page): Locator {
        return page.getByRole("button", { name: "Wikipediaで検索" }).first();
    }
}