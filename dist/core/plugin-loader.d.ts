/**
 * Loads all plugins from the content/plugins directory.
 * A plugin is a directory that contains an `index.ts` (or `index.js`) file.
 * This function will dynamically require the entry file, allowing the plugin
 * to register its hooks and initialize its logic.
 */
export declare const loadPlugins: () => void;
