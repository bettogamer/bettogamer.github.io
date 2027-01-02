## build-sitio

- How to add a post: one `.md` file in `src/content/posts/` (the folder is born with the first one), with `date` in quotes (`'2026-12-28'`: without them YAML turns 2027-02-30 into March 2), `network` and `url`, and under them the text as it went out, as plain text and not Markdown.
- The build with the sample posts: `SAMPLE_POSTS=1 npm run build` writes `dist-sample/` from `tests/sample-posts/`; serve it with `SAMPLE_POSTS=1 npx astro preview --port <n> --ignore-lock`. `dist/` never has them.
- The files of posts are in `.prettierignore`: Prettier would rewrite their text.
- With no posts the build prints two harmless warnings: the folder is missing and the collection is empty.

## proof-sitio

- The walk of a criterion that names the sample build needs `SAMPLE_POSTS=1`, in the build and in the preview.
