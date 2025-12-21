"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbInstance = exports.db = void 0;
const promise_1 = __importDefault(require("mysql2/promise"));
const database_1 = require("../config/database");
const logger_1 = __importDefault(require("./logger"));
const event_bus_1 = require("./event-bus");
class Database {
    static instance;
    pool;
    constructor() {
        const options = {
            waitForConnections: true,
            enableKeepAlive: true,
            keepAliveInitialDelay: 0,
            ...database_1.dbConfig, // Spread config last to allow overrides from env
        };
        this.pool = promise_1.default.createPool(options);
        this.testConnection();
    }
    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }
    async testConnection() {
        try {
            const connection = await this.pool.getConnection();
            logger_1.default.info('Database connection successful.');
            (0, event_bus_1.do_action)('database_connected', connection);
            connection.release();
        }
        catch (error) {
            logger_1.default.error(`Database connection failed: ${error}`);
            (0, event_bus_1.do_action)('database_connection_failed', error);
            // Gracefully exit if DB connection fails on start
            process.exit(1);
        }
    }
    getPool() {
        return this.pool;
    }
    async close() {
        await this.pool.end();
        logger_1.default.info('Database connection pool closed.');
    }
}
// Export a singleton instance of the database pool
exports.db = Database.getInstance().getPool();
exports.dbInstance = Database.getInstance();
//# sourceMappingURL=database.js.map