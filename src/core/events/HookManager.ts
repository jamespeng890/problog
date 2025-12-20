import { Hook, HookCallback, IHookManager } from '../../types/hooks';

/**
 * HookManager (Singleton)
 *
 * Implements the WordPress-style Action/Filter pattern.
 * - Actions: Events where listeners do something (no return value expected).
 * - Filters: Events where listeners modify a value and return it.
 */
export class HookManager implements IHookManager {
  private static instance: HookManager;
  private actions: Map<string, Hook[]> = new Map();
  private filters: Map<string, Hook[]> = new Map();

  private constructor() {}

  public static getInstance(): HookManager {
    if (!HookManager.instance) {
      HookManager.instance = new HookManager();
    }
    return HookManager.instance;
  }

  /**
   * Register an action (event listener)
   */
  public addAction(tag: string, callback: HookCallback, priority: number = 10): void {
    if (!this.actions.has(tag)) {
      this.actions.set(tag, []);
    }
    this.actions.get(tag)!.push({ tag, callback, priority });
    this.sortHooks(this.actions.get(tag)!);
  }

  /**
   * Execute an action
   */
  public async doAction(tag: string, ...args: any[]): Promise<void> {
    const hooks = this.actions.get(tag);
    if (!hooks) return;

    for (const hook of hooks) {
      await hook.callback(...args);
    }
  }

  /**
   * Register a filter (modifier)
   */
  public addFilter(tag: string, callback: HookCallback, priority: number = 10): void {
    if (!this.filters.has(tag)) {
      this.filters.set(tag, []);
    }
    this.filters.get(tag)!.push({ tag, callback, priority });
    this.sortHooks(this.filters.get(tag)!);
  }

  /**
   * Apply filters to a value
   */
  public async applyFilters(tag: string, value: any, ...args: any[]): Promise<any> {
    const hooks = this.filters.get(tag);
    if (!hooks) return value;

    let modifiedValue = value;
    for (const hook of hooks) {
        modifiedValue = await hook.callback(modifiedValue, ...args);
    }
    return modifiedValue;
  }

  private sortHooks(hooks: Hook[]): void {
    hooks.sort((a, b) => a.priority - b.priority);
  }
}

// Global Exports
export const hooks = HookManager.getInstance();
export const add_action = hooks.addAction.bind(hooks);
export const do_action = hooks.doAction.bind(hooks);
export const add_filter = hooks.addFilter.bind(hooks);
export const apply_filters = hooks.applyFilters.bind(hooks);
