import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../../../../src/core/database';
import { User } from '../../../../src/types/entities';
import { securityConfig } from '../../../../src/config/security';
import logger from '../../../../src/core/logger';

/**
 * Registers a new user.
 */
export async function registerUser(userData: Pick<User, 'username' | 'email' | 'displayName'> & { password: string }): Promise<Partial<User>> {
  const { username, email, displayName, password } = userData;

  const passwordHash = await bcrypt.hash(password, securityConfig.saltRounds);

  const [result] = await db.query(
    'INSERT INTO users (username, email, displayName, passwordHash, role) VALUES (?, ?, ?, ?, ?)',
    [username, email, displayName, passwordHash, 'administrator'] // Defaulting to admin for the first user
  );

  const newUserId = (result as any).insertId;
  const [userRows] = await db.query('SELECT id, username, email, displayName, role, createdAt FROM users WHERE id = ?', [newUserId]);
  
  logger.info(`New user registered: ${username} (ID: ${newUserId})`);
  return (userRows as Partial<User>[])[0];
}

/**
 * Logs a user in.
 */
export async function loginUser(credentials: Pick<User, 'email'> & { password: string }): Promise<{ token: string; user: Partial<User> }> {
  const { email, password } = credentials;

  const [userRows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  const user = (userRows as User[])[0];

  if (!user) {
    throw new Error('Authentication failed. User not found.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error('Authentication failed. Invalid password.');
  }

  // Do not include sensitive info in the token payload or the returned user object
  const userPayload = {
    id: user.id,
    username: user.username,
    role: user.role,
  };

  const token = jwt.sign(userPayload, securityConfig.jwtSecret, { expiresIn: '1d' });

  // Return a safe subset of the user object
  const { passwordHash, ...safeUser } = user;

  return { token, user: safeUser };
}
