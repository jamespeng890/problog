import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';
import { dbConfig } from '../../src/config/database';

async function initializeDatabase() {
  const { host, port, user, password, database } = dbConfig;
  console.log(`Connecting to database '${database}' on ${host}:${port}...`);

  try {
    // Connect without specifying a database initially, to ensure it exists
    const connection = await mysql.createConnection({ host, port, user, password });
    
    console.log(`Creating database '${database}' if it doesn't exist...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS 
${database}
;`);
    await connection.end();

    // Now connect to the specific database
    const db = mysql.createPool({ ...dbConfig, multipleStatements: true });
    
    const schemaPath = path.join(__dirname, '..', 'sql', 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log('Executing schema.sql...');
    await db.query(schemaSql);
    
    console.log('Database schema has been initialized successfully.');
    await db.end();
    process.exit(0);
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }
}

initializeDatabase();
