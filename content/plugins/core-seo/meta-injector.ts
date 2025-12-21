import { apply_filters } from '../../../../src/core/event-bus';

// A simplified representation of a post object
interface PostData {
    title: string;
    excerpt: string;
    // other post fields would be here
}

/**
 * Generates SEO-related HTML meta tags for a given post.
 *
 * @param {PostData} post - The data of the post being rendered.
 * @returns {string} A string containing HTML meta tags.
 */
export function injectMetaTags(post: PostData): string {
    // 1. Define base meta tags from the post data
    const meta: { [key: string]: string } = {
        'og:title': post.title,
        'og:type': 'article',
        'og:description': post.excerpt,
        'twitter:card': 'summary_large_image',
        'twitter:title': post.title,
        'twitter:description': post.excerpt,
    };
    
    // 2. Allow other plugins or the theme to modify these meta tags
    const filteredData = apply_filters<{ meta: { [key: string]: string }, post: PostData }>('seo_meta_tags', { meta, post });
    const finalMeta = filteredData.meta;

    // 3. Convert the meta object into an HTML string
    const tags = Object.entries(finalMeta)
        .map(([property, content]) => `<meta property="${property}" content="${escape(content)}" />`)
        .join('\n');

    return `\n<!-- Core SEO Plugin Meta Tags -->\n${tags}\n<!-- End Core SEO Plugin Meta Tags -->\n`;
}

/**
 * Simple HTML escaper to prevent injection issues.
 * A real-world library like `he` would be more robust.
 */
function escape(html: string): string {
    return html
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}
