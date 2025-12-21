/**
 * Represents the status of a post or comment.
 */
export type ContentStatus = 'published' | 'draft' | 'pending' | 'private' | 'trash';
/**
 * Base interface for all content entities like posts and pages.
 */
export interface BaseContent {
    id: number;
    authorId: number;
    createdAt: Date;
    updatedAt: Date;
    status: ContentStatus;
    commentStatus: 'open' | 'closed';
    commentCount: number;
}
/**
 * Represents a Post, which is the primary content type.
 */
export interface Post extends BaseContent {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featuredImage?: string;
}
/**
 * Represents a User in the system.
 */
export interface User {
    id: number;
    username: string;
    email: string;
    passwordHash: string;
    displayName: string;
    role: 'administrator' | 'editor' | 'author' | 'subscriber';
    createdAt: Date;
}
/**
 * Represents a Comment on a post.
 */
export interface Comment {
    id: number;
    postId: number;
    authorName: string;
    authorEmail: string;
    authorUrl?: string;
    content: string;
    createdAt: Date;
    status: ContentStatus;
    parentId?: number;
}
/**
 * Represents a Taxonomy term, like a category or tag.
 */
export interface Taxonomy {
    id: number;
    name: string;
    slug: string;
    type: 'category' | 'tag';
    description?: string;
}
