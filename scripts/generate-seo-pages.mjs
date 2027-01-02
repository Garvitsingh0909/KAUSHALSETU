import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const metaPath = path.join(rootDir, 'src', 'data', 'publicPagesMeta.json');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('ERROR: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const baseHtml = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceOrFail(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Could not find ${label} in dist/index.html`);
  }
  return html.replace(pattern, replacement);
}

for (const page of meta.pages) {
  const canonicalUrl = `${meta.siteUrl}${page.path}`;
  const safeTitle = escapeHtml(page.title);
  const safeDescription = escapeHtml(page.description);
  const safeH1 = escapeHtml(page.h1);
  const safeSummary = escapeHtml(page.noscriptSummary);

  const navLinks = [
    `<a href="/">Home</a>`,
    ...meta.pages.map(
      (item) => `<a href="${escapeHtml(item.path)}">${escapeHtml(item.navLabel)}</a>`
    ),
  ].join(' · ');

  let routeHtml = baseHtml;
  routeHtml = replaceOrFail(
    routeHtml,
    /<title>[\s\S]*?<\/title>/,
    `<title>${safeTitle}</title>`,
    '<title>'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    'canonical link'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDescription}" />`,
    'meta description'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    'og:url'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`,
    'og:title'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDescription}" />`,
    'og:description'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${canonicalUrl}" />`,
    'twitter:url'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    'twitter:title'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescription}" />`,
    'twitter:description'
  );
  routeHtml = replaceOrFail(
    routeHtml,
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <main style="max-width:680px;margin:64px auto;padding:24px;font-family:system-ui,-apple-system,sans-serif;line-height:1.6;">
        <h1>${safeH1}</h1>
        <p>${safeSummary}</p>
        <nav>${navLinks}</nav>
        <p>Please enable JavaScript to use the interactive platform, or contact <a href="mailto:support@kaushalsetu.in">support@kaushalsetu.in</a>.</p>
      </main>
    </noscript>`,
    '<noscript>'
  );

  const outDir = path.join(distDir, page.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), routeHtml, 'utf8');
}

console.log(`Generated ${meta.pages.length} static SEO HTML shells in dist/.`);
