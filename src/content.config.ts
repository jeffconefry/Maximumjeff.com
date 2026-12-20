import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per offering in src/content/items/. The frontmatter is the whole card;
// the body is unused for now (room for a detail page later).
const items = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/items' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['rhino', 'grasshopper', 'prints']),
      summary: z.string(),
      // Short spec strings shown in one line under the summary, e.g. "Rhino 8", "STL + 3MF".
      specs: z.array(z.string()).default([]),
      // Price in USD. Leave it out for free items.
      price: z.number().positive().optional(),
      // Free items: the file's key in the maximumjeff-files R2 bucket, served at /dl/<file>.
      file: z.string().optional(),
      // Paid items: checkout link (Lemon Squeezy / Gumroad for scripts, Stripe Payment Link for prints).
      buyUrl: z.string().url().optional(),
      // Render or photo, stored in src/assets/items/.
      image: image().optional(),
      imageAlt: z.string().optional(),
      // --- Support block (scripts). Everything below is optional; whatever is set shows under "details" on the card.
      version: z.string().optional(), // e.g. "1.0.0"
      released: z.coerce.date().optional(), // date of the current version
      // What it needs to run, one line each: "Rhino 8 SR10+", "Windows or Mac", "no plugins".
      requires: z.array(z.string()).default([]),
      // Install steps, in order. Plain text; `backticks` render as code.
      install: z.array(z.string()).default([]),
      // Quick start: the first thing to try after installing.
      usage: z.array(z.string()).default([]),
      // Newest first.
      changelog: z
        .array(z.object({ version: z.string(), date: z.coerce.date(), notes: z.array(z.string()) }))
        .default([]),
      knownIssues: z.array(z.string()).default([]),
      license: z.string().optional(), // e.g. "MIT", "Free for personal and commercial use"
      // Guides and docs: a full URL, or a site path for files in public/ (e.g. /wireblock/guide.md).
      docs: z
        .array(z.object({ label: z.string(), href: z.string().regex(/^(https:\/\/|\/)/) }))
        .default([]),
      sourceUrl: z.string().url().optional(), // public repo, if any
      // Where bug reports go. Leave out to fall back to the site contact email.
      supportUrl: z.string().url().optional(),
      // Lower numbers show first.
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

export const collections = { items };
