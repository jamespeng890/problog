import { add_action } from '../../../src/core/events/HookManager';
import { HOOKS } from '../../../src/core/events/constants';
import { Logger } from '../../../src/core/utils/Logger';

// Core SEO Plugin
// Demonstrates decoupling by injecting meta tags via hooks.

export function init() {
    Logger.info('Core SEO Plugin Loaded');

    add_action(HOOKS.WP_HEAD, async () => {
        // In a real SSR scenario, this would likely append to a buffer or context
        // For now, we simulate the action.
        Logger.info('<meta name="generator" content="NexusCMS Enterprise" />');
        Logger.info('<meta name="robots" content="index, follow" />');
    });

    add_action(HOOKS.THE_TITLE, async (title: string) => {
        Logger.info(`SEO Processing Title: ${title}`);
    });
}

// Auto-init if required by loader, or loader calls init()
init();
