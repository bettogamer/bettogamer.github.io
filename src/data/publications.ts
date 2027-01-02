import { getCollection, type CollectionEntry } from 'astro:content';

/** Every type of publication, in the order of the filter, with the labels of its cards and of its button. */
export const publicationTypes = {
  post: { label: 'Post', filterLabel: 'Posts' },
  article: { label: 'Article', filterLabel: 'Articles' },
} as const;

/** A short text that went out on a network, with the address of the original. */
export type Post = CollectionEntry<'posts'>['data'] & {
  type: 'post';
  /** Plain text, not Markdown: its paragraphs and line breaks are the ones of the original. */
  text: string;
};

/** The text of a post file. It throws, which stops the build, when there is none: the schema only sees the fields. */
function readText({ body = '', filePath }: CollectionEntry<'posts'>): string {
  if (body.trim() === '') {
    throw new Error(`The post ${filePath} has no text under its fields.`);
  }
  return body;
}

const postEntries = await getCollection('posts');

/** Every post, in the order of the writing page: the latest first, and those of one day by the name of their file. */
export const publications: Post[] = postEntries
  .sort(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id),
  )
  .map((entry) => ({ type: 'post', ...entry.data, text: readText(entry) }));
