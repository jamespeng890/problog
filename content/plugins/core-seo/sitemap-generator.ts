import { db } from '../../../../src/core/database';
import { apply_filters } from '../../../../src/core/event-bus';

// Define a simple type for a post, which would likely be in a global types file
interface Post {
  slug: string;
  updated_at: Date;
}

/**
 * Generates an XML sitemap.
 * In a real application, this function would query the database for all public
 * post types, pages, and other content to include in the sitemap.
 *
 * @returns {Promise<string>} The XML sitemap as a string.
 */
export async function generateSitemap(): Promise<string> {
  // 1. Fetch data from the database (simulated)
  // const [posts] = await db.query<Post[]>('SELECT slug, updated_at FROM posts WHERE status = "published"');
  const simulatedPosts: Post[] = [
    { slug: 'hello-world', updated_at: new Date() },
    { slug: 'another-post', updated_at: new Date('2023-11-20T10:00:00Z') },
    { slug: 'welcome-to-the-cms', updated_at: new Date('2023-10-01T15:30:00Z') },
  ];

  // 2. Allow other plugins to add or remove URLs from the sitemap
  const finalPosts = apply_filters<Post[]>('sitemap_post_list', simulatedPosts);

  // 3. Build the XML structure
  const siteUrl = apply_filters<string>('site_url', 'http://localhost:8080');
  
  const urls = finalPosts
    .map(post => `
      <url>
        <loc>${siteUrl}/${post.slug}</loc>
        <lastmod>${post.updated_at.toISOString()}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
      </url>
    `)
    .join('');

  const xml = `
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${urls}
    </urlset>
  `.trim();

  // 4. Allow final modification of the complete XML
  return apply_filters<string>('sitemap_xml', xml);
}
