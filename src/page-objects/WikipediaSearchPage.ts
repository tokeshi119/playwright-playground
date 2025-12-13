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
     * Wikipediaのトップページに移動する
     * 
     * @param page - Pageインスタンス
     */
    static async goto(page: Page): Promise<void> {
        await page.goto(this.BASE_URL);
    }

    /**
     * ページが開くまで待機する
     * 
     * @param page - Pageインスタンス
     * @param timeout - タイムアウト時間（ミリ秒）
     */
    static async waitForOpenPage(
        page: Page,
        timeout: number = WAIT_CONFIG.ELEMENT_TIMEOUT
    ): Promise<void> {
        await page.waitForURL(/https:\/\/(www\.)?wikipedia\.(com|co\.jp|org).*/, {
            timeout,
        });
    }
    


    // ========================================
    // Locator取得メソッド（get〜）
    // ========================================

    /**
     * 検索入力フィールドを取得する
     * 
     * Wikipediaのトップページは英語なので、"Search"を使用します。
     * より確実にするため、searchboxロールとidセレクタの両方を試します。
     * 
     * @param page - Pageインスタンス
     * @returns 検索入力のLocator
     */
    static getSearchInput(page: Page): Locator {
        // Wikipediaのメイン検索フィールド（id="searchInput"）
        return page.locator("#searchInput");
    }


    /**
     * 検索ボタンを取得する
     * 
     * Wikipediaのトップページの検索ボタンを取得します。
     * 
     * @param page - Pageインスタンス
     * @returns ボタンのLocator
     */
    static getSearchButton(page: Page): Locator {
        // Wikipediaのトップページの検索ボタン
        return page.getByRole("button", { name: "Search" }).first();
    }

    // ========================================
    // アクションメソッド
    // ========================================

    /**
     * 検索クエリを入力する
     * 
     * @param page - Pageインスタンス
     * @param query - 検索クエリ
     */
    static async inputSearchQuery(page: Page, query: string): Promise<void> {
        const searchInput = this.getSearchInput(page);
        // 検索フィールドが表示されるまで待機
        await searchInput.waitFor({ state: "visible", timeout: WAIT_CONFIG.ELEMENT_TIMEOUT });
        await searchInput.fill(query);
    }

    /**
     * 検索ボタンをクリックする
     * 
     * @param page - Pageインスタンス
     */
    static async clickSearchButton(page: Page): Promise<void> {
        await this.getSearchButton(page).click();
    }

    /**
     * 検索を実行する（入力とクリックを一度に行う）
     * 
     * @param page - Pageインスタンス
     * @param query - 検索クエリ
     */
    static async search(page: Page, query: string): Promise<void> {
        await this.inputSearchQuery(page, query);
        await this.clickSearchButton(page);
    }
}