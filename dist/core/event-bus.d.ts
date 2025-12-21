/**
 * The FilterCallback defines the signature for a function that can be used in a filter.
 * It takes a value of type T and must return a value of the same type T.
 */
type FilterCallback<T> = (value: T) => T;
/**
 * Registers an action callback for a given hook. Alias for `emitter.on(hookName, callback)`.
 * These are "fire and forget" events.
 *
 * @param {string} hookName The name of the action hook.
 * @param {(...args: any[]) => void} callback The function to execute when the action is triggered.
 */
export declare const add_action: (hookName: string, callback: (...args: any[]) => void) => void;
/**
 * Triggers an action hook, executing all registered callbacks. Alias for `emitter.emit(hookName, ...args)`.
 *
 * @param {string} hookName The name of the action hook.
 * @param {...any[]} args Arguments to pass to the action callbacks.
 */
export declare const do_action: (hookName: string, ...args: any[]) => void;
/**
 * Registers a filter callback for a given hook. These callbacks are chained and must
 * return a modified (or same) value.
 *
 * @template T The type of the value to be filtered.
 * @param {string} hookName The name of the filter hook.
 * @param {FilterCallback<T>} callback The function that will process the value.
 */
export declare const add_filter: <T>(hookName: string, callback: FilterCallback<T>) => void;
/**
 * Applies all registered filters to a value.
 *
 * @template T The type of the value being filtered.
 * @param {string} hookName The name of the filter hook.
 * @param {T} value The initial value to filter.
 * @returns {T} The value after all filters have been applied.
 */
export declare const apply_filters: <T>(hookName: string, value: T) => T;
export {};
