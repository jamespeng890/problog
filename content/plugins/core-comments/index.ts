import { add_filter } from '../../../src/core/events/HookManager';
import { HOOKS } from '../../../src/core/events/constants';
import { Logger } from '../../../src/core/utils/Logger';

// Core Comments Plugin
// Appends comment HTML to the post content.

export function init() {
    Logger.info('Core Comments Plugin Loaded');

    add_filter(HOOKS.THE_CONTENT, async (content: string) => {
        const commentsHtml = `
            <div id="comments">
                <h3>Comments</h3>
                <p>No comments yet.</p>
            </div>
        `;
        return content + commentsHtml;
    });
}

init();
