import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../../middleware/auth.middleware';
export declare function getPosts(req: Request, res: Response): Promise<void>;
export declare function getPostById(req: Request, res: Response): Promise<void>;
export declare function createPost(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function updatePost(req: Request, res: Response): Promise<void>;
export declare function deletePost(req: Request, res: Response): Promise<void>;
