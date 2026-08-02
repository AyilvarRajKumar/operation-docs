// Import all markdown content from the virtual module provided by the Vite plugin.
// The plugin reads markdown files from the repository root at build time,
// which works reliably both in dev and production (including Netlify deployments
// where the base directory is set to "web/").
import markdownContent from 'virtual:markdown-content';

export default markdownContent as Record<string, string>;
