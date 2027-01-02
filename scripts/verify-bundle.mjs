import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

const REQUIRED_FILES = [
  'index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'favicon.ico',
  'favicon.png',
  'assets/favicon.ico',
  'assets/favicon-16x16.png',
  'assets/favicon-32x32.png',
  'assets/favicon-48x48.png',
  'assets/favicon-96x96.png',
  'assets/favicon-192x192.png',
  'assets/favicon-512x512.png',
  'assets/apple-touch-icon.png',
  'career-pathways/index.html',
  'skill-assessments/index.html',
  'for-schools/index.html',
  'faq/index.html',
  'login/index.html',
];

const FORBIDDEN_PATTERNS = [
  /devansh0547/i,
  /Garvit@Swabhiman/i,
];

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory does not exist. Run npm run build first.');
  process.exit(1);
}

for (const file of REQUIRED_FILES) {
  const fullPath = path.join(distDir, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`ERROR: Missing required build output dist/${file}`);
    process.exit(1);
  }
}

const metaPath = path.resolve(process.cwd(), 'src', 'data', 'publicPagesMeta.json');
const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
for (const page of meta.pages) {
  const routeHtml = fs.readFileSync(path.join(distDir, page.slug, 'index.html'), 'utf8');
  const expectedCanonical = `href="${meta.siteUrl}${page.path}"`;
  if (!routeHtml.includes(expectedCanonical)) {
    console.error(`ERROR: dist/${page.slug}/index.html missing canonical ${expectedCanonical}`);
    process.exit(1);
  }
  if (!routeHtml.includes(`<title>${page.title.replace(/&/g, '&amp;')}</title>`)) {
    console.error(`ERROR: dist/${page.slug}/index.html missing expected title "${page.title}"`);
    process.exit(1);
  }
}

const textExtensions = new Set(['.js', '.mjs', '.cjs', '.css', '.html', '.json', '.xml', '.txt']);
const files = walkFiles(distDir);
const leaks = [];

for (const file of files) {
  if (!textExtensions.has(path.extname(file))) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(content)) {
      leaks.push(`${path.relative(process.cwd(), file)} matched ${pattern}`);
    }
  }
}

if (leaks.length > 0) {
  console.error('ERROR: Sensitive string detected in client bundle:\n' + leaks.join('\n'));
  process.exit(1);
}

console.log(`Bundle verification passed: ${REQUIRED_FILES.length} required outputs present, ${files.length} files scanned, 0 leaks.`);
