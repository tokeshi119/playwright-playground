/**
 * Playwright学習プロジェクト - エントリーポイント
 * 
 * このファイルは各モジュールの再エクスポートを行います。
 */

// コアモジュール
export { launchChrome, DEFAULT_DEBUG_PORT } from "./core/launchChrome.js";
export {
    fetchBrowserInstance,
    fetchChromeDevToolsData,
    getFirstTab,
    getLatestTab,
    openNewTab,
    closeTabsExceptFirst,
} from "./core/browserConnection.js";

// ユーティリティ
export {
    WAIT_CONFIG,
    sleep,
    waitRandomTime,
    retryCondition,
} from "./utils/waitUtils.js";

// Page Objects
export { GoogleSearchPage } from "./page-objects/GoogleSearchPage.js";
export { GoogleSearchResultPage } from "./page-objects/GoogleSearchResultPage.js";
export { SampleLoginPage } from "./page-objects/SampleLoginPage.js";

