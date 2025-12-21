import { Request, Response, NextFunction } from 'express';
import { User } from '../types/entities';
export interface AuthenticatedRequest extends Request {
    user?: User;
}
/**
 * Middleware to verify JWT tokens and attach user info to the request.
 * It protects routes by ensuring a valid token is present.
 */
export declare const authMiddleware: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
