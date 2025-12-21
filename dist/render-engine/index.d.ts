declare class RenderEngine {
    private theme;
    private themeDir;
    private pathCache;
    private partialCache;
    constructor(theme?: string);
    /**
     * Resolves the full path to a template file, implementing a basic fallback hierarchy.
     * @param template - The base name of the template (e.g., 'post', 'index').
     * @returns The resolved file path.
     * @throws If no suitable template can be found.
     */
    private resolveTemplatePath;
    /**
     * Renders a page by combining a main layout with a specific template.
     * It injects data and allows plugins to filter the final HTML output.
     * @param res - The Express response object.
     * @param template - The name of the main content template (e.g., 'post').
     * @param data - The data to be passed to the template.
     */
    renderPage(res: any, template: string, data?: Record<string, any>): Promise<void>;
}
export declare const renderEngine: RenderEngine;
export {};
