import { add_action, add_filter } from '../../../../src/core/event-bus';
import logger from '../../../../src/core/logger';
import { Express } from 'express';
import { generateSitemap } from './sitemap-generator';
import { injectMetaTags } from './meta-injector';

logger.info('Initializing Core SEO Plugin...');

// 1. Add a new route for the sitemap
add_action('system_routes_register', (app: Express) => {
  logger.debug('Core SEO plugin registering /sitemap.xml route.');
  app.get('/sitemap.xml', async (req, res) => {
    try {
      const sitemap = await generateSitemap();
      res.header('Content-Type', 'application/xml');
      res.send(sitemap);
    } catch (error) {
      logger.error('Failed to generate sitemap:', error);
      res.status(500).send('Error generating sitemap');
    }
  });
});

// 2. Add a filter to inject SEO meta tags into the page head
// This demonstrates how a theme's render engine would allow modification.
add_filter('page_head_html', (currentHeadHtml: string) => {
  logger.debug('Core SEO plugin injecting meta tags.');
  const post = { // This would be the actual post data for the current page
    title: 'Example Post Title',
    excerpt: 'A short summary of the post content.',
  };
  const seoTags = injectMetaTags(post);
  return currentHeadHtml + seoTags;
});

// 3. Announce that the plugin has loaded its hooks
add_action('plugin_loaded_core-seo', () => {
    logger.info('Core SEO plugin has been successfully loaded and hooks are registered.');
});
