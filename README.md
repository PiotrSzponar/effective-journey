# Node.js assignments

## TL;DR

Use Node.js 24 and run these commands from the repository root to install dependencies and test every assignment.

```sh
npm run setup
npm test
```

## Assignments

Each folder under `assignments/` is a standalone npm project with its own instructions, source code, tests, and lockfile. The upstream links point to the exact template revisions used as the starting point.

| Assignment instructions | Upstream template |
|---|---|
| [03 · Introduction to Node.js](assignments/node-03-introduction-to-node/README.md) | [`555743f`](https://github.com/node-js-templates/node-03-introduction-to-node/tree/555743f1b2b408d51acbde3af7eebc4f751751da) |
| [04 · HTTP and file system](assignments/node-04-http-fs-http/README.md) | [`42393f0`](https://github.com/node-js-templates/node-04-http-fs-http/tree/42393f049b9d912c4cf36cb7d30319aa730bffb0) |
| [05 · Callbacks](assignments/node-05-callbacks/README.md) | [`94413c3`](https://github.com/node-js-templates/node-05-callbacks/tree/94413c3bfe2ddba02e72d200ca11eb9f0348b559) |

## Run and test

The [shared runner](scripts/assignments.cjs) discovers direct subfolders with a `package.json` and runs npm from each assignment directory. This keeps relative paths to fixtures and files such as `.env` local to that assignment.

- `npm run setup` runs `npm ci` in each assignment, including development dependencies. Keep the lockfile alongside its `package.json`.
- `npm test` runs every assignment's test script, continues through failures, and exits nonzero if any suite fails.
- `npm run assignments -- lint` runs `lint` in every assignment that defines it. The same command works for other npm scripts, such as `build`.

To run a single assignment from the root, use `--prefix` with its folder.

```sh
npm --prefix assignments/node-03-introduction-to-node test
npm --prefix assignments/node-03-introduction-to-node start -- --name Anna
```

## Add an assignment

1. Copy the files from the public template at a specific commit into a new direct subfolder of `assignments/`, using the upstream repository name for the folder. Import the snapshot as regular files in this repository.
2. Keep the template instructions, starter code, tests, fixtures, and workflow files. Review the workflow for setup steps and checks. Make the test suite runnable through `npm test` in the assignment folder, and create a `package-lock.json` if the template lacks one. Keep local `.env` files out of Git.
3. Add a row linking to the local assignment README and the upstream commit. The shared runner and CI discover the new project automatically.
4. Run `npm run setup` and `npm test` from the root. Record whether any failures already occur on the imported starter code so later reviews have a baseline.

## Review an assignment

1. Open the assignment README and its tests to identify the required behavior, entry points, and expected output. Use the pinned upstream revision to compare the current files with the starter.
2. Review the implementation and test edge cases described in the assignment. Run the assignment's suite by itself, then run `npm test` from the root to check the other assignments.
3. Record the commands and results, including which failures are already present in untouched starter code. Use the supplied tests as the review baseline.

## GitHub Actions

The [root workflow](.github/workflows/assignments.yml) runs `npm run setup` and `npm test` on Node.js 24 for pushes, pull requests, and manual runs. The `.github` files inside assignment folders are preserved as references for the original checks. [GitHub Classroom was retired in August 2026](https://github.blog/changelog/2026-08-27-github-classroom-deprecated/).
