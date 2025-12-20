import handlebars from 'handlebars';
import fs from 'fs/promises';
import path from 'path';
import { Logger } from '../utils/Logger';

export class ThemeEngine {
  private themeDir: string;
  private currentTheme: string;

  constructor(currentTheme: string = 'nexus-classic') {
    this.currentTheme = currentTheme;
    this.themeDir = path.resolve(process.cwd(), 'content/themes', currentTheme, 'templates');
  }

  public async render(templateName: string, context: any): Promise<string> {
    try {
      const templatePath = path.join(this.themeDir, `${templateName}.hbs`);
      const source = await fs.readFile(templatePath, 'utf-8');
      const template = handlebars.compile(source);
      return template(context);
    } catch (error) {
      Logger.error(`Failed to render template ${templateName}`, error);
      return `<h1>Error Rendering Template: ${templateName}</h1>`;
    }
  }
}
