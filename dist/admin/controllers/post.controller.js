"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPosts = getPosts;
exports.getPostById = getPostById;
exports.createPost = createPost;
exports.updatePost = updatePost;
exports.deletePost = deletePost;
const PostService = __importStar(require("../services/post.service"));
const logger_1 = __importDefault(require("../../core/logger"));
async function getPosts(req, res) {
    try {
        const posts = await PostService.findAll();
        res.status(200).json(posts);
    }
    catch (error) {
        logger_1.default.error('Failed to get posts:', error);
        res.status(500).json({ message: 'Failed to retrieve posts.' });
    }
}
async function getPostById(req, res) {
    try {
        const id = Number(req.params.id);
        const post = await PostService.findById(id);
        if (!post) {
            res.status(404).json({ message: `Post with ID ${id} not found.` });
            return;
        }
        res.status(200).json(post);
    }
    catch (error) {
        logger_1.default.error(`Failed to get post ${req.params.id}:`, error);
        res.status(500).json({ message: 'Failed to retrieve the post.' });
    }
}
async function createPost(req, res) {
    try {
        const authorId = req.user?.id;
        if (!authorId) {
            res.status(401).json({ message: 'Authentication error: User ID not found.' });
            return;
        }
        const post = await PostService.create(req.body, authorId);
        res.status(201).json(post);
    }
    catch (error) {
        logger_1.default.error('Failed to create post:', error);
        res.status(500).json({ message: 'Failed to create the post.' });
    }
}
async function updatePost(req, res) {
    try {
        const id = Number(req.params.id);
        const post = await PostService.update(id, req.body);
        res.status(200).json(post);
    }
    catch (error) {
        logger_1.default.error(`Failed to update post ${req.params.id}:`, error);
        res.status(500).json({ message: 'Failed to update the post.' });
    }
}
async function deletePost(req, res) {
    try {
        const id = Number(req.params.id);
        await PostService.remove(id);
        res.status(204).send(); // No content
    }
    catch (error) {
        logger_1.default.error(`Failed to delete post ${req.params.id}:`, error);
        res.status(500).json({ message: 'Failed to delete the post.' });
    }
}
//# sourceMappingURL=post.controller.js.map