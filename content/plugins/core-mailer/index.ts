import { add_action } from '../../../src/core/events/HookManager';
import { Logger } from '../../../src/core/utils/Logger';

// Core Mailer Plugin
// Listens for registration events.

const HOOK_USER_REGISTER = 'user_register';

export function init() {
    Logger.info('Core Mailer Plugin Loaded');

    add_action(HOOK_USER_REGISTER, async (userId: string) => {
        Logger.info(`[Mailer] Sending welcome email to user ${userId}...`);
        // await sendEmail(...)
        Logger.info(`[Mailer] Email sent.`);
    });
}

init();
