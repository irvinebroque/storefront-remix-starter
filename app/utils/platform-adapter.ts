export const IS_CF_PAGES =
  typeof process === 'undefined' ||
  (typeof navigator !== 'undefined' &&
    navigator.userAgent === 'Cloudflare-Workers');

// This hack is to prevent `node` modules/packages being bundled in the
// Cloudflare Workers / Pages context, which causes an error.
export async function safeRequireNodeDependency(module: string) {
  return import(module.split('').join(''));
}
