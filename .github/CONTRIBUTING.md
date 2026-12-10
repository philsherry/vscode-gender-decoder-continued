# Contributing

Thank you for helping. Please read the [code of conduct](CODE_OF_CONDUCT.md) and the [roadmap](../docs/ROADMAP.md) first, so your work fits the plan.
The reasoning behind past decisions is in [RESEARCH.md](../docs/RESEARCH.md).

## Before you start

- Check the roadmap and open issues. If your idea is not there, open an issue before writing much code.
- Small fixes can go straight to a pull request.

## Setting up

You need Node 22 or newer. The extension has no dependencies, so there is nothing to install.

```sh
npm test
```

## Trying your change in VS Code

Open the repository folder in VS Code and press `F5`. This opens a second window, the Extension Development Host, with the extension loaded.

## Rules for a pull request

- **Branch from `main`.** One change per pull request.
- **Every bug fix has a test** that fails without the fix.
- **Add a `CHANGELOG.md` entry** under **Unreleased**, in [Keep a Changelog](https://keepachangelog.com/) style.
- **Pull requests are squash-merged.** The title becomes the commit message: `type: lowercase description`, 72 characters or fewer, no full stop. Types: `feat`, `fix`, `docs`, `test`, `build`, `ci`, `refactor`, `chore`.
- **Checks must pass.** CI runs the tests and packages the extension on the supported Node versions.
- Do not commit generated output or personal notes.

## Language and tone

This extension is about language, so wording in the docs, messages, and tests matters. Describe people as they describe themselves, avoid assuming a reader's abilities, and see [ACCESSIBILITY.md](../ACCESSIBILITY.md).

## Credit

The project continues work by Chris Alexander, and their history stays in the repository. Contributors are credited in the changelog and the release notes.

## Releasing

Releases are cut by the maintainer. Change `version` in `package.json`, move the `[Unreleased]` entries in `CHANGELOG.md` under a new `## [x.y.z] - date` heading in one pull request, and run `npm run release:check` first.
