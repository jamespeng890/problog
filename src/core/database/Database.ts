import mysql, { Pool, PoolOptions } from 'mysql2/promise';
import { Logger } from '../utils/Logger';

export class Database {
  private static instance: Database;
  private pool: Pool;

  private constructor() {
    const config: PoolOptions = {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || 'password',
      database: process.env.DB_NAME || 'nexuscms',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    };

    this.pool = mysql.createPool(config);
    Logger.info('Database connection pool created.');
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async query(sql: string, params?: any[]): Promise<any> {
    try {
      const [results] = await this.pool.execute(sql, params);
      return results;
    } catch (error) {
      Logger.error(`Database Query Failed: ${sql}`, error);
      throw error;
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}
