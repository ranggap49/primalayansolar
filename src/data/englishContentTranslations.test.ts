import test from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import {
  localizeActivity,
  localizeArticle,
  localizeBrochure,
  localizeCompanyAddress,
  localizeFaq,
  localizeGeoBranch,
  localizeOperatingHours,
  localizeProject,
  localizeService,
  localizeVideo
} from './englishContentTranslations';

register(
  `data:text/javascript,${encodeURIComponent(
    'export async function load(url, ctx, next) { if (/\\.(jpg|jpeg|png|webp|svg)$/i.test(url)) return { format: "module", source: `export default ${JSON.stringify(url)};`, shortCircuit: true }; return next(url, ctx); }'
  )}`
);

test('all seeded services, projects, activities, videos, and brochures translate to English', async () => {
  const { INITIAL_CMS_STATE } = await import('./initialData');

  for (const srv of INITIAL_CMS_STATE.services) {
    const en = localizeService(srv, 'en');
    assert.notEqual(en.title, srv.title, `Service ${srv.id} title should be translated`);
    assert.notEqual(en.description, srv.description, `Service ${srv.id} description should be translated`);
  }

  for (const prj of INITIAL_CMS_STATE.projects) {
    const en = localizeProject(prj, 'en');
    assert.notEqual(en.title, prj.title, `Project ${prj.id} title should be translated`);
    assert.notEqual(en.summary, prj.summary, `Project ${prj.id} summary should be translated`);
  }

  for (const act of INITIAL_CMS_STATE.activities) {
    const en = localizeActivity(act, 'en');
    assert.notEqual(en.title, act.title, `Activity ${act.id} title should be translated`);
    assert.notEqual(en.description, act.description, `Activity ${act.id} desc should be translated`);
  }

  for (const vid of INITIAL_CMS_STATE.videos) {
    const en = localizeVideo(vid, 'en');
    assert.notEqual(en.title, vid.title, `Video ${vid.id} title should be translated`);
    assert.notEqual(en.description, vid.description, `Video ${vid.id} desc should be translated`);
  }

  for (const brc of INITIAL_CMS_STATE.brochures) {
    const en = localizeBrochure(brc, 'en');
    assert.notEqual(en.title, brc.title, `Brochure ${brc.id} title should be translated`);
    assert.notEqual(en.type, brc.type, `Brochure ${brc.id} type should be translated`);
  }
});

test('all 8 seeded articles, 27 FAQs, and 14 geo branches translate to English cleanly', async () => {
  const { INITIAL_CMS_STATE } = await import('./initialData');

  for (const art of INITIAL_CMS_STATE.articles) {
    const en = localizeArticle(art, 'en');
    assert.notEqual(en.title, art.title, `Article ${art.id} title should be translated`);
    assert.notEqual(en.content, art.content, `Article ${art.id} content should be translated`);
  }

  for (const faq of INITIAL_CMS_STATE.faqs) {
    const en = localizeFaq(faq, 'en');
    assert.notEqual(en.question, faq.question, `FAQ ${faq.id} question should be translated`);
    assert.notEqual(en.answer, faq.answer, `FAQ ${faq.id} answer should be translated`);
  }

  for (const branch of INITIAL_CMS_STATE.geoBranches) {
    const en = localizeGeoBranch(branch, 'en');
    assert.notEqual(
      en.localSeoTitle,
      branch.localSeoTitle,
      `Branch ${branch.id} localSeoTitle should be translated`
    );
    assert.notEqual(
      en.localSeoDescription,
      branch.localSeoDescription,
      `Branch ${branch.id} localSeoDescription should be translated`
    );
  }

  assert.match(
    localizeOperatingHours(INITIAL_CMS_STATE.siteSettings.operatingHours, 'en'),
    /Mon – Fri/
  );
  assert.match(
    localizeCompanyAddress(INITIAL_CMS_STATE.siteSettings.address, 'en'),
    /North Jakarta/
  );
});
