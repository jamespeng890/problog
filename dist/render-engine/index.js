"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderEngine = void 0;
const ejs_1 = __importDefault(require("ejs"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const promises_1 = __importDefault(require("fs/promises"));
const logger_1 = __importDefault(require("../core/logger"));
const event_bus_1 = require("../core/event-bus");
const app_config_1 = require("../config/app.config");
class RenderEngine {
    theme;
    themeDir;
    pathCache = new Map();
    partialCache = new Map();
    constructor(theme = 'enterprise-default') {
        this.theme = theme;
        this.themeDir = path_1.default.join(__dirname, '..', '..', 'content', 'themes', this.theme);
        logger_1.default.info(`RenderEngine initialized with theme: '${this.theme}'`);
    }
    /**
     * Resolves the full path to a template file, implementing a basic fallback hierarchy.
     * @param template - The base name of the template (e.g., 'post', 'index').
     * @returns The resolved file path.
     * @throws If no suitable template can be found.
     */
    async resolveTemplatePath(template) {
        if (app_config_1.NODE_ENV === 'production' && this.pathCache.has(template)) {
            return this.pathCache.get(template);
        }
        const primaryPath = path_1.default.join(this.themeDir, `${template}.ejs`);
        try {
            await promises_1.default.access(primaryPath);
            if (app_config_1.NODE_ENV === 'production')
                this.pathCache.set(template, primaryPath);
            return primaryPath;
        }
        catch {
            // Primary not found, check fallback
        }
        const indexPath = path_1.default.join(this.themeDir, 'index.ejs');
        try {
            await promises_1.default.access(indexPath);
            logger_1.default.debug(`Template '${template}.ejs' not found. Falling back to 'index.ejs'.`);
            if (app_config_1.NODE_ENV === 'production')
                this.pathCache.set(template, indexPath);
            return indexPath;
        }
        catch {
            // Fallback not found
        }
        throw new Error(`Could not resolve template '${template}' or fallback 'index.ejs' in theme '${this.theme}'.`);
    }
    /**
     * Renders a page by combining a main layout with a specific template.
     * It injects data and allows plugins to filter the final HTML output.
     * @param res - The Express response object.
     * @param template - The name of the main content template (e.g., 'post').
     * @param data - The data to be passed to the template.
     */
    async renderPage(res, template, data = {}) {
        try {
            const templatePath = await this.resolveTemplatePath(template);
            const defaultData = {
                site: { title: 'Enterprise CMS' }, // Default site data
                page: {}, // Page-specific data
                ...data,
                // EJS utility to include partials from the correct theme directory
                include_partial: (partial, partialData = {}) => {
                    const partialPath = path_1.default.join(this.themeDir, 'templates', `${partial}.ejs`);
                    let content;
                    // Use cache in production to avoid sync fs calls
                    if (app_config_1.NODE_ENV === 'production' && this.partialCache.has(partialPath)) {
                        content = this.partialCache.get(partialPath);
                    }
                    else {
                        if (!fs_1.default.existsSync(partialPath))
                            return `<p>Partial not found: ${partial}</p>`;
                        content = fs_1.default.readFileSync(partialPath, 'utf-8');
                        if (app_config_1.NODE_ENV === 'production')
                            this.partialCache.set(partialPath, content);
                    }
                    return ejs_1.default.render(content, { ...data, ...partialData });
                }
            };
            // The core render function that combines the template with data
            // Enable EJS caching in production
            const render = () => ejs_1.default.renderFile(templatePath, defaultData, { cache: app_config_1.NODE_ENV === 'production' });
            // Pass the render function through a filter to allow themes/plugins to wrap it or change it
            const finalRender = (0, event_bus_1.apply_filters)('render_engine_render_function', render);
            finalRender()
                .then((html) => {
                // Allow final filtering of the complete HTML string
                const finalHtml = (0, event_bus_1.apply_filters)('render_engine_final_html', html);
                res.send(finalHtml);
            })
                .catch((err) => {
                logger_1.default.error(`EJS render error in '${templatePath}': ${err}`);
                res.status(500).send('A server error occurred during page rendering.');
            });
        }
        catch (error) {
            logger_1.default.error(`RenderEngine error: ${error}`);
            if (error instanceof Error) {
                res.status(500).send(error.message);
            }
            else {
                res.status(500).send('An unknown error occurred in the render engine.');
            }
        }
    }
}
// Export a singleton instance
exports.renderEngine = new RenderEngine();
//# sourceMappingURL=index.js.map