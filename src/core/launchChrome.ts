import { launch, LaunchedChrome } from "chrome-launcher";

/**
 * Chrome起動オプション
 */
interface LaunchOptions {
    /** 起動時に開くURL */
    startingUrl?: string;
    /** デバッグポート番号 */
    port?: number;
}

/**
 * Chromeブラウザを起動する
 * 
 * chrome-launcherを使用して、リモートデバッグが有効な状態でChromeを起動します。
 * これにより、PlaywrightがCDP（Chrome DevTools Protocol）経由で接続できます。
 * 
 * @param options - 起動オプション
 * @returns LaunchedChrome インスタンス
 * 
 * @example
 * ```typescript
 * const chrome = await launchChrome({ startingUrl: "https://google.com" });
 * console.log(`Chrome PID: ${chrome.pid}`);
 * 
 * // 終了時
 * chrome.kill();
 * ```
 */
export const launchChrome = async (
    options: LaunchOptions = {},
): Promise<LaunchedChrome> => {
    const { 
        startingUrl = "https://google.com", 
        port = 9222 
    } = options;

    return await launch({
        startingUrl,
        port,
    });
};

/**
 * デフォルトのポート番号
 */
export const DEFAULT_DEBUG_PORT = 9222;

