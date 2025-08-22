export default async function seed({ strapi }: { strapi: any }) {
  // Seed only once
  const flagKey = 'gms:seeded';
  const already = await strapi.store({ type: 'app', name: 'gms', key: flagKey }).get();
  if (already) return;

  // Create a minimal Global Setting single type if empty
  try {
    const existing = await strapi.entityService.findMany('api::global-setting.global-setting');
    if (!existing || (Array.isArray(existing) && existing.length === 0)) {
      await strapi.entityService.create('api::global-setting.global-setting', {
        data: {
          siteTitle: 'GMS IT Services & Consultancy',
          footerText: '© 2025 GMS IT Services & Consultancy. All rights reserved.',
          publishedAt: new Date(),
        },
      });
    }
  } catch {}

  // Create one Service/Industry/Case Study/Blog Post if none exist
  const seeds: Array<{ uid: string; data: any }> = [
    {
      uid: 'api::service.service',
      data: {
        title: 'Cloud Migration',
        slug: 'cloud-migration',
        description: 'Seamless cloud migration services.',
        category: 'cloud',
        publishedAt: new Date(),
      },
    },
    {
      uid: 'api::industry.industry',
  data: { title: 'Healthcare', slug: 'healthcare', description: 'Tech for healthcare.', publishedAt: new Date() },
    },
    {
      uid: 'api::case-study.case-study',
      data: { title: 'App Modernization', slug: 'app-modernization', summary: 'Legacy app modernization.', publishedAt: new Date() },
    },
    {
      uid: 'api::blog-post.blog-post',
      data: { title: 'Welcome to our blog', slug: 'welcome', content: 'First post!', publishedAt: new Date() },
    },
  ];

  for (const { uid, data } of seeds) {
    try {
      const existing = await strapi.entityService.findMany(uid as any, { limit: 1 });
      if (!existing || existing.length === 0) {
        await strapi.entityService.create(uid as any, { data });
      }
    } catch (err: any) {
      strapi.log.warn(`Seed for ${uid} skipped: ${err?.message || err}`);
    }
  }

  await strapi.store({ type: 'app', name: 'gms', key: flagKey }).set({ value: true });
}
