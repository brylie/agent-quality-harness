import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// The names of the skills in /skills. A page lists the skills that bundle it
// in its `skills` frontmatter. The enum makes a typo fail the build, instead
// of silently leaving a page out of a skill.
export const skillNames = ['assess-quality-harness'] as const;

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        skills: z.array(z.enum(skillNames)).default([]),
      }),
    }),
  }),
};
