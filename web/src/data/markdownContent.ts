// Import all markdown files at build time using Vite's glob import
const markdownModules = import.meta.glob('../../**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// Build a mapping from relative file paths to their content
// Paths from glob are like "../../README.md", "../../01-CLO-Legal/README.md", etc.
// We normalize them to "README.md", "01-CLO-Legal/README.md", etc.
const markdownContent: Record<string, string> = {};

for (const [rawPath, content] of Object.entries(markdownModules)) {
  // Remove the leading "../../" prefix
  const normalizedPath = rawPath.replace(/^\.\.\/\.\.\//, '');
  // Skip any paths that start with web/ or .agents/ or node_modules/
  if (
    normalizedPath.startsWith('web/') ||
    normalizedPath.startsWith('.agents/') ||
    normalizedPath.startsWith('node_modules/')
  ) {
    continue;
  }
  markdownContent[normalizedPath] = content;
}

export default markdownContent;
