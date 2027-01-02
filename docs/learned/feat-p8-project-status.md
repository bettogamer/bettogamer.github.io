## build-sitio

- `tests/integration/counters.test.ts` edits a copy of `src/data/projects.ts` by matching a literal line (`export const projects: Project[] = [`) and inserts a project there: reshaping that file, or adding a required field to a project, means updating the test.
- A text that only a script shows goes in an empty element with `empty:hidden`: the "hides nothing" test of `projects.test.ts` rejects `hidden` in `main`. The text is still inside the inline script of the published HTML: a test that looks for it strips the scripts first.
