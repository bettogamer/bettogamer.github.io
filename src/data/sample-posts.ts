/**
 * Whether this build was asked, with the variable `SAMPLE_POSTS`, to carry the posts of `tests/sample-posts/`
 * in place of the published ones. It goes to a folder of its own: `dist/` never has a sample.
 */
export const withSamplePosts = Boolean(process.env.SAMPLE_POSTS);
