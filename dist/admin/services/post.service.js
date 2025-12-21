"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAll = findAll;
exports.findById = findById;
exports.create = create;
exports.update = update;
exports.remove = remove;
const database_1 = require("../../core/database");
// Service to handle business logic for Posts
async function findAll() {
    const [rows] = await database_1.db.query('SELECT id, authorId, title, slug, status, createdAt, updatedAt FROM posts WHERE status != "trash" ORDER BY updatedAt DESC');
    return rows;
}
async function findById(id) {
    const [rows] = await database_1.db.query('SELECT * FROM posts WHERE id = ?', [id]);
    return rows[0] || null;
}
async function create(data, authorId) {
    const slug = data.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
    const postData = {
        ...data,
        authorId,
        slug: `${slug}-${Date.now()}` // Ensure slug is unique
    };
    const [result] = await database_1.db.query('INSERT INTO posts SET ?', [postData]);
    const newPostId = result.insertId;
    const newPost = await findById(newPostId);
    if (!newPost)
        throw new Error('Failed to create or find the new post.');
    return newPost;
}
async function update(id, data) {
    await database_1.db.query('UPDATE posts SET ? WHERE id = ?', [data, id]);
    const updatedPost = await findById(id);
    if (!updatedPost)
        throw new Error(`Post with ID ${id} not found after update.`);
    return updatedPost;
}
async function remove(id) {
    // Soft delete by changing status to "trash"
    await database_1.db.query('UPDATE posts SET status = "trash" WHERE id = ?', [id]);
}
//# sourceMappingURL=post.service.js.map