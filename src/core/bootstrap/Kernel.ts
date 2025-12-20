import express, { Express } from 'express';
import { Logger } from '../utils/Logger';
import { do_action, apply_filters } from '../events/HookManager';
import { HOOKS } from '../events/constants';
import { PluginLoader } from '../plugins/PluginLoader';
import { ThemeEngine } from '../theme/ThemeEngine';

export class Kernel {
  public app: Express;
  public themeEngine: ThemeEngine;

  constructor() {
    this.app = express();
    this.themeEngine = new ThemeEngine(process.env.THEME || 'nexus-classic');
  }

  public async bootstrap() {
    Logger.info('Bootstrapping NexusCMS Kernel...');

    // 1. Init System
    await do_action(HOOKS.INIT);

    // 2. Load Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    // 3. Load Plugins
    const pluginLoader = new PluginLoader();
    await pluginLoader.loadPlugins();
    await do_action(HOOKS.PLUGINS_LOADED);

    // 4. Setup Theme/Routes
    await do_action(HOOKS.THEME_SETUP);

    this.setupDefaultRoutes();
  }

  private setupDefaultRoutes() {
    this.app.get('/', async (req, res) => {
        // Mocking post content retrieval
        let content = "This is the default Hello World post.";

        // Apply Filters (Plugins can modify this)
        content = await apply_filters(HOOKS.THE_CONTENT, content);

        const html = await this.themeEngine.render('index', {
            title: 'Home',
            content: content
        });
        res.send(html);
    });

    // Add 404 handler
    this.app.use(async (req, res) => {
        const html = await this.themeEngine.render('404', { url: req.url });
        res.status(404).send(html);
    });
  }

  public start(port: number) {
    this.app.listen(port, () => {
      Logger.info(`NexusCMS running on port ${port}`);
    });
  }
}
