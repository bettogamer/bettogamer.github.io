## build-sitio

- `tests/integration/counters.test.ts` edits a copy of `src/data/projects.ts` by matching a literal line (`export const projects: Project[] = [`) and inserts a project there: reshaping that file, or adding a required field to a project, means updating the test.
