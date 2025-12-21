"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = __importDefault(require("winston"));
const app_config_1 = require("../config/app.config");
const { combine, timestamp, printf, colorize } = winston_1.default.format;
// Custom log format
const logFormat = printf(({ level, message, timestamp }) => {
    return `${timestamp} [${level}]: ${message}`;
});
const logger = winston_1.default.createLogger({
    level: app_config_1.NODE_ENV === 'development' ? 'debug' : 'info',
    format: combine(colorize(), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), logFormat),
    transports: [
        new winston_1.default.transports.Console(),
        // In a real-world scenario, you would also add file transports for errors and combined logs
        // new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
        // new winston.transports.File({ filename: 'logs/combined.log' }),
    ],
    exceptionHandlers: [
        new winston_1.default.transports.Console(),
        // new winston.transports.File({ filename: 'logs/exceptions.log' })
    ],
    rejectionHandlers: [
        new winston_1.default.transports.Console(),
        // new winston.transports.File({ filename: 'logs/rejections.log' })
    ]
});
exports.default = logger;
//# sourceMappingURL=logger.js.map