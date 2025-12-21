"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const security_1 = require("../config/security");
/**
 * Middleware to verify JWT tokens and attach user info to the request.
 * It protects routes by ensuring a valid token is present.
 */
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization denied. No token provided.' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, security_1.securityConfig.jwtSecret);
        // In a real app, you would fetch the full user object from the DB
        // to ensure they still exist and have valid permissions.
        // For now, the decoded payload is enough.
        req.user = decoded;
        next();
    }
    catch (error) {
        return res.status(401).json({ message: 'Authorization denied. Invalid token.' });
    }
};
exports.authMiddleware = authMiddleware;
//# sourceMappingURL=auth.middleware.js.map