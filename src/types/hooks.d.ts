export type HookCallback = (...args: any[]) => any;

export interface Hook {
  tag: string;
  callback: HookCallback;
  priority: number;
}

export interface IHookManager {
  addAction(tag: string, callback: HookCallback, priority?: number): void;
  doAction(tag: string, ...args: any[]): Promise<void>;
  addFilter(tag: string, callback: HookCallback, priority?: number): void;
  applyFilters(tag: string, value: any, ...args: any[]): Promise<any>;
}
