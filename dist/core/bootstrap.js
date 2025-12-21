"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config"); // Make sure this is the first import
const express_1 = __importDefault(require("express"));
const app_config_1 = require("../config/app.config");
const logger_1 = __importDefault(require("./logger"));
const database_1 = require("./database"); // Initializes DB connection
const plugin_loader_1 = require("./plugin-loader");
const event_bus_1 = require("./event-bus");
const render_engine_1 = require("../render-engine");
const path_1 = __importDefault(require("path"));
class Application {
    app;
    server;
    constructor() {
        this.app = (0, express_1.default)();
        this.initialize();
    }
    async initialize() {
        logger_1.default.info(`Starting Enterprise CMS in ${app_config_1.NODE_ENV} mode...`);
        // Trigger an action to signify the bootstrap process is starting
        (0, event_bus_1.do_action)('system_bootstrap_start', this.app);
        // Core middleware
        this.app.use(express_1.default.json());
        this.app.use(express_1.default.urlencoded({ extended: true }));
        // A hook to add custom middleware
        // For example, a security plugin could hook here to add helmet, cors, etc.
        (0, event_bus_1.do_action)('system_middleware_register', this.app);
        // A hook to register static asset serving
        (0, event_bus_1.do_action)('system_static_serve_register', this.app);
        // Load all plugins, which will in turn register their routes, hooks, etc.
        (0, plugin_loader_1.loadPlugins)();
        // A hook for registering routes. Core plugins will use this.
        (0, event_bus_1.do_action)('system_routes_register', this.app);
        // Add a test route to render the theme
        this.app.get('/', (req, res) => {
            render_engine_1.renderEngine.renderPage(res, 'index', {
                page: {
                    title: 'Welcome to the Future of CMS',
                    template: 'index'
                }
            });
        });
        // A simple health check endpoint
        this.app.get('/health', (req, res) => {
            res.status(200).json({ status: 'ok', timestamp: new Date() });
        });
        // Final action before server starts
        (0, event_bus_1.do_action)('system_before_listen', this.app);
    }
    listen() {
        this.server = this.app.listen(app_config_1.APP_PORT, () => {
            logger_1.default.info(`Server is listening on http://localhost:${app_config_1.APP_PORT}`);
            (0, event_bus_1.do_action)('system_listen_success', this.app);
        }).on('error', (err) => {
            logger_1.default.error(`Server failed to start: ${err.message}`);
            (0, event_bus_1.do_action)('system_listen_error', err);
            process.exit(1);
        });
    }
    async shutdown() {
        logger_1.default.info('Shutting down...');
        if (this.server) {
            this.server.close(() => {
                logger_1.default.info('HTTP server closed.');
            });
        }
        await database_1.dbInstance.close();
        process.exit(0);
    }
}
const app = new Application();
app.listen();
process.on('SIGTERM', () => app.shutdown());
process.on('SIGINT', () => app.shutdown());
// Example of how to hook into the system from the outside
(0, event_bus_1.add_action)('system_bootstrap_start', () => {
    logger_1.default.debug('The system bootstrap process has officially started.');
});
// Register the static asset server for the default theme
(0, event_bus_1.add_action)('system_static_serve_register', (app) => {
    const themeDir = path_1.default.join(__dirname, '..', '..', 'content', 'themes', 'enterprise-default');
    app.use('/assets', express_1.default.static(path_1.default.join(themeDir, 'assets')));
    logger_1.default.info('Serving static assets from default theme.');
});
//# sourceMappingURL=bootstrap.js.map