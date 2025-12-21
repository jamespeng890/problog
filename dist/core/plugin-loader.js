"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPlugins = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const logger_1 = __importDefault(require("./logger"));
const event_bus_1 = require("./event-bus");
const PLUGINS_DIR = path_1.default.join(__dirname, '..', '..', 'content', 'plugins');
/**
 * Loads all plugins from the content/plugins directory.
 * A plugin is a directory that contains an `index.ts` (or `index.js`) file.
 * This function will dynamically require the entry file, allowing the plugin
 * to register its hooks and initialize its logic.
 */
const loadPlugins = () => {
    logger_1.default.info('Starting plugin loading process...');
    (0, event_bus_1.do_action)('before_plugins_loaded');
    try {
        const pluginDirs = fs_1.default.readdirSync(PLUGINS_DIR, { withFileTypes: true })
            .filter(dirent => dirent.isDirectory())
            .map(dirent => dirent.name);
        for (const dir of pluginDirs) {
            const pluginPath = path_1.default.join(PLUGINS_DIR, dir);
            // Look for index.ts first, then index.js for compiled environments
            const entryPointTs = path_1.default.join(pluginPath, 'index.ts');
            const entryPointJs = path_1.default.join(pluginPath, 'index.js');
            let entryPoint;
            if (fs_1.default.existsSync(entryPointTs)) {
                entryPoint = entryPointTs;
            }
            else if (fs_1.default.existsSync(entryPointJs)) {
                entryPoint = entryPointJs;
            }
            if (entryPoint) {
                try {
                    logger_1.default.info(`Loading plugin: ${dir}`);
                    // The `require` call executes the plugin's entry file,
                    // allowing it to register its actions and filters.
                    require(entryPoint);
                    (0, event_bus_1.do_action)(`plugin_loaded_${dir}`);
                }
                catch (error) {
                    logger_1.default.error(`Failed to load plugin: ${dir}. Error: ${error}`);
                }
            }
            else {
                logger_1.default.warn(`Plugin directory '${dir}' does not have an index.ts or index.js entry point. Skipping.`);
            }
        }
        (0, event_bus_1.do_action)('after_plugins_loaded');
        logger_1.default.info('All plugins loaded.');
    }
    catch (error) {
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
            logger_1.default.warn(`Plugins directory not found at ${PLUGINS_DIR}. Skipping plugin loading.`);
        }
        else {
            logger_1.default.error(`Error reading plugins directory: ${error}`);
        }
    }
};
exports.loadPlugins = loadPlugins;
//# sourceMappingURL=plugin-loader.js.map