import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  SEO_KEYWORD_AUDIT_CATEGORIES,
  SEO_AUDIT_PDF_PUBLIC_URL,
  getSeoAuditSummary
} from './seoKeywordAuditReport';

function collectWebsiteSourceText(): string {
  const root = process.cwd();
  const files: string[] = [path.join(root, 'index.html')];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (
        (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) &&
        !fullPath.includes('seoKeywordAuditReport') &&
        !fullPath.endsWith('.test.ts')
      ) {
        files.push(fullPath);
      }
    }
  }

  walk(path.join(root, 'src'));
  return files
    .map((filePath) => fs.readFileSync(filePath, 'utf8'))
    .join('\n')
    .toLowerCase();
}

test('SEO keyword audit covers all 119 strategic keywords with 100% installation status', () => {
  const summary = getSeoAuditSummary();
  assert.equal(summary.totalCategories, 10);
  assert.equal(summary.totalKeywords, 119);
  assert.equal(summary.installedKeywords, 119);
  assert.equal(summary.coveragePercent, 100);
  assert.equal(
    SEO_AUDIT_PDF_PUBLIC_URL,
    '/downloads/Laporan-Audit-Keyword-SEO-GEO-Prima-Solar-Energi.pdf'
  );
});

test('every audit entry has a non-empty keyword, location, and intent', () => {
  for (const cat of SEO_KEYWORD_AUDIT_CATEGORIES) {
    assert.ok(cat.entries.length > 0, `Category ${cat.id} should not be empty`);
    for (const entry of cat.entries) {
      assert.ok(entry.keyword.trim().length > 0);
      assert.ok(entry.locations.trim().length > 0);
      assert.ok(entry.intent.trim().length > 0);
    }
  }
});

test('every single one of the 96 keywords actually exists in real website source files', () => {
  const sourceText = collectWebsiteSourceText();
  const missing: string[] = [];

  for (const cat of SEO_KEYWORD_AUDIT_CATEGORIES) {
    for (const entry of cat.entries) {
      const raw = entry.keyword.toLowerCase();
      const normalized = raw.replace(/\s+\?$/, '?');
      if (!sourceText.includes(raw) && !sourceText.includes(normalized)) {
        missing.push(entry.keyword);
      }
    }
  }

  assert.deepEqual(missing, [], `Missing keywords in actual website source: ${missing.join(', ')}`);
});
