import fs from 'fs/promises';
import path from 'path';
import { Logger } from '../utils/Logger';

export class PluginLoader {
  private pluginDir: string;

  constructor(pluginDir?: string) {
    this.pluginDir = pluginDir || path.resolve(process.cwd(), 'content/plugins');
  }

  public async loadPlugins(): Promise<void> {
    Logger.info(`Scanning for plugins in ${this.pluginDir}`);

    try {
      const entries = await fs.readdir(this.pluginDir, { withFileTypes: true });
      const dirs = entries.filter(e => e.isDirectory());

      for (const dir of dirs) {
        const pluginPath = path.join(this.pluginDir, dir.name);
        await this.loadPlugin(pluginPath);
      }
    } catch (error) {
        Logger.warn('No plugins found or plugins directory missing.');
    }
  }

  private async loadPlugin(pluginPath: string) {
    try {
        // Attempt to import index.ts or index.js
        // In a real app, we'd check for plugin.json for metadata first
        const entryPoint = path.join(pluginPath, 'index');
        Logger.info(`Loading plugin: ${path.basename(pluginPath)}`);

        // Dynamic import
        await import(entryPoint);

    } catch (error) {
        Logger.error(`Failed to load plugin at ${pluginPath}`, error);
    }
  }
}
