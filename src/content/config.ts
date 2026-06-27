import { defineCollection, z } from 'astro:content';

// One entry per syllabus module. The body is MDX so each page can embed the
// small SVG diagram components where a visual helps understanding.
const modules = defineCollection({
  type: 'content',
  schema: z.object({
    // Order in the sidebar / prev-next navigation.
    order: z.number(),
    // Label shown as the "Module N" tag (a string so "5 & 6" works).
    moduleLabel: z.string(),
    // Lecture hours from the syllabus, e.g. "3 L".
    lectures: z.string(),
    title: z.string(),
    // One-line description used on cards and meta tags.
    summary: z.string(),
  }),
});

export const collections = { modules };
