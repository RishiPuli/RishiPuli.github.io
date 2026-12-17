import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    slugOverride: z.string().optional(),
    tagline: z.string(),
    category: z.enum(['Agentic AI', 'Healthcare ML', 'AI Platform', 'Computer Vision']),
    date: z.string(),
    status: z.enum(['Verified Repository', 'Pending Source Verification']),
    featuredOrder: z.number().int().min(1).max(4),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    stack: z.array(z.string()),
    highlightsRecruiter: z.array(z.string()),
    highlightsEngineer: z.array(z.string()),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        context: z.string(),
      })
    ),
    role: z.string(),
    limitationsSummary: z.string(),
    screenshots: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
};
