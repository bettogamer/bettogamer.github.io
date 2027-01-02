import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';
import { withSamplePosts } from './data/sample-posts';

const addressFault = 'The address of the original, starting with `https://`';

const postFiles = glob({
  pattern: '*.md',
  base: withSamplePosts ? './tests/sample-posts' : './src/content/posts',
});

/** One file per post: these fields, and under them the text as it went out. */
const posts = defineCollection({
  loader: {
    name: 'post-files',
    // The text is not Markdown, but `glob` renders it. That rendering is left out: with it, the build would look
    // for the images that a text names, and stop when one is not there.
    load: ({ store, ...context }) =>
      postFiles.load({
        ...context,
        store: {
          ...store,
          set: (entry) =>
            store.set({
              ...entry,
              rendered: undefined,
              assetImports: undefined,
            }),
        },
      }),
  },
  schema: z.object({
    /** The day it went out. In quotes in the file: without them YAML makes it a moment in time. */
    date: z.iso.date("A real day, in quotes: '2026-12-28'"),
    network: z.enum(['LinkedIn']),
    /** The address of the original. */
    url: z.url(addressFault).startsWith('https://', addressFault),
  }),
});

export const collections = { posts };
