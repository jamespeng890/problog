"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apply_filters = exports.add_filter = exports.do_action = exports.add_action = void 0;
const events_1 = require("events");
/**
 * A type guard to check if a listener is a valid FilterCallback.
 */
function isFilterCallback(listener) {
    return typeof listener === 'function';
}
class EventBus extends events_1.EventEmitter {
    /**
     * Triggers a filter hook. It sequentially executes all registered callbacks for a given hook,
     * passing the output of one callback as the input to the next.
     *
     * @template T The type of the value being filtered.
     * @param {string} hookName The unique name of the filter hook.
     * @param {T} initialValue The initial value to be passed through the filter chain.
     * @returns {T} The final value after being processed by all filter callbacks.
     */
    apply_filter(hookName, initialValue) {
        const listeners = this.listeners(hookName);
        if (!listeners || listeners.length === 0) {
            return initialValue;
        }
        let currentValue = initialValue;
        for (const listener of listeners) {
            if (isFilterCallback(listener)) {
                currentValue = listener(currentValue);
            }
        }
        return currentValue;
    }
}
// Singleton instance of our EventBus
const GlobalEventBus = new EventBus();
// Set a higher limit for listeners, as a complex CMS might have many plugins hooking into the same event.
GlobalEventBus.setMaxListeners(50);
/**
 * Registers an action callback for a given hook. Alias for `emitter.on(hookName, callback)`.
 * These are "fire and forget" events.
 *
 * @param {string} hookName The name of the action hook.
 * @param {(...args: any[]) => void} callback The function to execute when the action is triggered.
 */
const add_action = (hookName, callback) => {
    GlobalEventBus.on(hookName, callback);
};
exports.add_action = add_action;
/**
 * Triggers an action hook, executing all registered callbacks. Alias for `emitter.emit(hookName, ...args)`.
 *
 * @param {string} hookName The name of the action hook.
 * @param {...any[]} args Arguments to pass to the action callbacks.
 */
const do_action = (hookName, ...args) => {
    GlobalEventBus.emit(hookName, ...args);
};
exports.do_action = do_action;
/**
 * Registers a filter callback for a given hook. These callbacks are chained and must
 * return a modified (or same) value.
 *
 * @template T The type of the value to be filtered.
 * @param {string} hookName The name of the filter hook.
 * @param {FilterCallback<T>} callback The function that will process the value.
 */
const add_filter = (hookName, callback) => {
    GlobalEventBus.on(hookName, callback);
};
exports.add_filter = add_filter;
/**
 * Applies all registered filters to a value.
 *
 * @template T The type of the value being filtered.
 * @param {string} hookName The name of the filter hook.
 * @param {T} value The initial value to filter.
 * @returns {T} The value after all filters have been applied.
 */
const apply_filters = (hookName, value) => {
    return GlobalEventBus.apply_filter(hookName, value);
};
exports.apply_filters = apply_filters;
//# sourceMappingURL=event-bus.js.map