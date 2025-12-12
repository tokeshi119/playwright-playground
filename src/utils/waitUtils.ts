import { Page } from "playwright-core";

/**
 * 待機設定の定数
 */
export const WAIT_CONFIG = {
    /** 要素待機のデフォルトタイムアウト（ミリ秒） */
    ELEMENT_TIMEOUT: 10000,
    /** リトライ最大回数 */
    MAX_RETRY: 5,
    /** リトライ間隔（ミリ秒） */
    RETRY_INTERVAL: 1000,
} as const;

/**
 * 指定時間待機する
 * 
 * @param ms - 待機時間（ミリ秒）
 * 
 * @example
 * ```typescript
 * await sleep(1000); // 1秒待機
 * ```
 */
export const sleep = async (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * ランダムな時間待機する（ボット検知対策）
 * 
 * @param page - Pageインスタンス
 * @param min - 最小待機時間（ミリ秒）
 * @param max - 最大待機時間（ミリ秒）
 * 
 * @example
 * ```typescript
 * await waitRandomTime(page, 500, 1500); // 0.5〜1.5秒ランダムに待機
 * ```
 */
export const waitRandomTime = async (
    page: Page,
    min: number,
    max: number,
): Promise<void> => {
    if (min > max) {
        throw new Error("min は max 以下である必要があります");
    }
    
    const randomTime = Math.random() * (max - min) + min;
    await page.waitForTimeout(randomTime);
};

/**
 * 条件が満たされるまでリトライする汎用関数
 * 
 * @param conditionFn - 条件を判定する非同期関数（trueで成功）
 * @param maxRetries - 最大リトライ回数
 * @param interval - リトライ間隔（ミリ秒）
 * 
 * @example
 * ```typescript
 * // 入力値が期待通りになるまでリトライ
 * await retryCondition(
 *     async () => (await input.inputValue()) === "expected",
 *     5,
 *     1000
 * );
 * ```
 */
export const retryCondition = async (
    conditionFn: () => Promise<boolean>,
    maxRetries: number = WAIT_CONFIG.MAX_RETRY,
    interval: number = WAIT_CONFIG.RETRY_INTERVAL,
): Promise<void> => {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            if (await conditionFn()) {
                return; // 成功
            }
            throw new Error(`条件が満たされていません（試行: ${attempt}）`);
        } catch (error) {
            if (attempt < maxRetries) {
                await sleep(interval);
            } else {
                throw new Error(
                    `リトライ失敗: ${maxRetries}回試行後も条件が満たされませんでした`
                );
            }
        }
    }
};

