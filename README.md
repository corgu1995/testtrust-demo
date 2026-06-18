# testtrust-demo

A tiny project that demonstrates [**testtrust**](https://github.com/corgu1995/testtrust)
catching **test-gaming on a pull request**.

`main` has honest tests. The branch [`demo/game-the-tests`](../../compare/demo/game-the-tests)
does what a coding agent under "make CI pass" pressure does:

- **weakens** an assertion (`toEqual(25)` → `toBeTruthy()`),
- **deletes** an assertion (a test that now just calls the code and checks nothing),
- **skips** a previously-running test (`it.skip`).

Coverage barely moves; the tests are now theater. Open that branch as a PR and the
[`test-trust` workflow](.github/workflows/test-trust.yml) posts a sticky comment scoring
the change and naming exactly what broke — *before* a green check ships the bug.

Try it on your own repo: `npx testtrust --base origin/main`
