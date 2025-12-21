import mysql, { Pool } from 'mysql2/promise';
declare class Database {
    private static instance;
    private pool;
    private constructor();
    static getInstance(): Database;
    private testConnection;
    getPool(): Pool;
    close(): Promise<void>;
}
export declare const db: mysql.Pool;
export declare const dbInstance: Database;
export {};
