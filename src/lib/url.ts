/* Base-path helpers for GitHub Pages (site served under /NuDesign-Website/).
   Astro auto-prefixes bundled assets, but NOT public/ asset paths or <a href>s,
   so every internal link and public image must go through u(). */

// e.g. "/NuDesign-Website/" (always has a trailing slash)
export const BASE = import.meta.env.BASE_URL;
const BASE_NO_SLASH = BASE.replace(/\/$/, '');

/** Prefix an internal, root-relative path with the base. Leaves absolute URLs,
 *  hashes, mailto:, and tel: untouched. */
export function u(path = ''): string {
  if (/^(?:[a-z]+:|\/\/|#)/i.test(path)) return path;
  return (BASE_NO_SLASH + '/' + String(path).replace(/^\//, '')).replace(/([^:])\/{2,}/g, '$1/');
}

/** Remove the base prefix from a pathname (for active-state comparisons). */
export function stripBase(pathname: string): string {
  if (BASE_NO_SLASH && pathname.startsWith(BASE_NO_SLASH)) {
    return pathname.slice(BASE_NO_SLASH.length) || '/';
  }
  return pathname;
}
