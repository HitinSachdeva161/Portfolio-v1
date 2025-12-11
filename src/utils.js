// Utility functions

export function createPageUrl(pageName) {
  // Convert page name to URL-friendly format
  return `/${pageName.toLowerCase().replace(/\s+/g, '-')}`;
}

