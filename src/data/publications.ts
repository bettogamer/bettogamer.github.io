import { getCollection, type CollectionEntry } from 'astro:content';

/** Every type of publication, with the label of its cards. */
export const publicationTypes = {
  post: { label: 'Post' },
} as const;

/** A short text that went out on a network, with the address of the original. */
export type Post = CollectionEntry<'posts'>['data'] & {
  type: 'post';
  /** Plain text, not Markdown: its paragraphs and line breaks are the ones of the original. */
  text: string;
};

const postEntries = await getCollection('posts');

/** Every post, in the order of the writing page: the latest first, and those of one day by the name of their file. */
export const publications: Post[] = postEntries
  .sort(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id),
  )
  .map(({ data, body = '' }) => ({ type: 'post', ...data, text: body }));
