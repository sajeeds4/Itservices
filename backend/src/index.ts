// import type { Core } from '@strapi/strapi';

import seed from './bootstrap/seed';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi } /* : { strapi: Core.Strapi } */) {
    // Auto-enable public role permissions for read endpoints used by the frontend
    try {
      const PUBLIC_ROLE_TYPE = 'public';
      const role = await strapi.db
        .query('plugin::users-permissions.role')
        .findOne({ where: { type: PUBLIC_ROLE_TYPE } });

      if (role) {
        const roleId = role.id;
        const enable = async (action: string) => {
          const existing = await strapi.db
            .query('plugin::users-permissions.permission')
            .findOne({ where: { action, role: roleId } });
          if (!existing) {
            await strapi.db
              .query('plugin::users-permissions.permission')
              .create({ data: { action, role: roleId, enabled: true } });
          } else if (!existing.enabled) {
            await strapi.db
              .query('plugin::users-permissions.permission')
              .update({ where: { id: existing.id }, data: { enabled: true } });
          }
        };

        const uids = [
          'api::service.service',
          'api::industry.industry',
          'api::case-study.case-study',
          'api::blog-post.blog-post',
        ];

        for (const uid of uids) {
          await enable(`${uid}.find`);
          await enable(`${uid}.findOne`);
        }

        // Single type: global-setting (read only)
        await enable('api::global-setting.global-setting.find');

        // Contact message: allow public create for the contact form
        await enable('api::contact-message.contact-message.create');
      }
    } catch (err) {
      strapi.log.warn(`Auto-permissions setup skipped: ${err?.message || err}`);
    }
    // Optionally seed minimal content on startup (enable with ENABLE_AUTO_SEED=true)
    if (process.env.ENABLE_AUTO_SEED === 'true') {
      try {
        await seed({ strapi } as any);
      } catch (err) {
        strapi.log.warn(`Seeding skipped: ${err?.message || err}`);
      }
    }
  },
};
