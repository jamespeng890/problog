import dotenv from 'dotenv';
import path from 'path';

export class ConfigService {
  private static instance: ConfigService;

  private constructor() {
    // Load .env from root
    // Assuming dist/src/core/config/ConfigService.js, root is ../../../
    // Or src/core/config/ConfigService.ts, root is ../../../
    // Using process.cwd() is safer in Node.js apps
    dotenv.config({ path: path.resolve(process.cwd(), '.env') });
  }

  public static getInstance(): ConfigService {
    if (!ConfigService.instance) {
      ConfigService.instance = new ConfigService();
    }
    return ConfigService.instance;
  }

  public get(key: string, defaultValue: string = ''): string {
    return process.env[key] || defaultValue;
  }

  public getNumber(key: string, defaultValue: number = 0): number {
    const val = process.env[key];
    return val ? parseInt(val, 10) : defaultValue;
  }
}

export const config = ConfigService.getInstance();
