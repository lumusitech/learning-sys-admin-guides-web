import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    level: z.string().optional(),
    section: z.string().optional(),
    meta: z
      .array(
        z.object({
          label: z.string(),
          value: z.string().optional(),
          links: z
            .array(
              z
                .object({
                  id: z.string().optional(),
                  href: z.string().url().optional(),
                  label: z.string().optional(),
                  kind: z.enum(['doc', 'video', 'visual', 'rfc', 'lab']).optional(),
                })
                .refine((link) => Boolean(link.id) !== Boolean(link.href), {
                  message: 'Cada enlace debe tener exactamente uno de id o href',
                }),
            )
            .optional(),
        }),
      )
      .optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { docs };
