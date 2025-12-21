"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.securityConfig = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.securityConfig = {
    jwtSecret: process.env.JWT_SECRET || 'a-very-weak-secret-key-that-should-be-changed',
    saltRounds: 10,
    corsOrigin: process.env.CORS_ORIGIN || '*'
};
//# sourceMappingURL=security.js.map