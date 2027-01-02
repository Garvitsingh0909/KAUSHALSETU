import publicPagesMeta from '../data/publicPagesMeta.json';

export type PublicTopicSlug =
  | 'career-pathways'
  | 'skill-assessments'
  | 'for-schools'
  | 'faq'
  | 'login';

export interface PublicTopicPageMeta {
  slug: PublicTopicSlug;
  path: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  noscriptSummary: string;
  priority: string;
  changefreq: string;
}

export const SITE_URL = publicPagesMeta.siteUrl;
export const HOME_META = publicPagesMeta.home;
export const PUBLIC_TOPIC_PAGES = publicPagesMeta.pages as PublicTopicPageMeta[];
export const PUBLIC_TOPIC_NAV_PAGES = PUBLIC_TOPIC_PAGES.filter((page) => page.slug !== 'login');

export function findTopicPageByPath(pathname: string): PublicTopicPageMeta | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return PUBLIC_TOPIC_PAGES.find((page) => page.path === normalized) ?? null;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyRouteSeoMeta(meta: { path: string; title: string; description: string }) {
  if (typeof document === 'undefined') return;
  const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setCanonicalLink(canonicalUrl);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('name', 'twitter:url', canonicalUrl);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
}
