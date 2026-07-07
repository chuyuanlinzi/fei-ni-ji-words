import { defineCollection, z } from "astro:content";

const baseSchema = z.object({
  title: z.string(),
  description: z.string(),
  h1: z.string(),
  lang: z.enum(["en", "zh-CN"]),
  slug: z.string(),
  section: z.string(),
  order: z.number().optional(),
  related: z.array(z.string()).default([]),
});

const guides = defineCollection({
  type: "content",
  schema: baseSchema.extend({
    pageType: z.enum([
      "home",
      "overview",
      "chart",
      "history",
      "influence",
      "faq",
      "references",
    ]),
  }),
});

const letters = defineCollection({
  type: "content",
  schema: baseSchema.extend({
    pageType: z.literal("letter"),
    transliteration: z.string(),
    letterOrder: z.number(),
  }),
});

export const collections = { guides, letters };
