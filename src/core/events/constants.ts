// Standard Hook Constants
export const HOOKS = {
  // System Bootstrap
  INIT: 'system_init',
  PLUGINS_LOADED: 'plugins_loaded',
  THEME_SETUP: 'theme_setup',

  // HTTP / Router
  REQUEST_RECEIVED: 'request_received',
  RESPONSE_SEND: 'response_send',

  // Content / DB
  POST_SAVE: 'post_save',
  POST_DELETE: 'post_delete',

  // SEO & Head
  WP_HEAD: 'wp_head',
  WP_FOOTER: 'wp_footer',

  // Filterable Data
  THE_CONTENT: 'the_content',
  THE_TITLE: 'the_title',
  TEMPLATE_INCLUDE: 'template_include',
};
