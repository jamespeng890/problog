import { Post } from '../../types/entities';
export declare function findAll(): Promise<Post[]>;
export declare function findById(id: number): Promise<Post | null>;
export declare function create(data: Partial<Post>, authorId: number): Promise<Post>;
export declare function update(id: number, data: Partial<Post>): Promise<Post>;
export declare function remove(id: number): Promise<void>;
