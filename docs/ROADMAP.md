# Roadmap

What we are aiming for. The reasoning is in [RESEARCH.md](RESEARCH.md). Where a choice has not been made, it is marked **Proposed**.

## First release

- Test with NVDA.
- Check the two outline styles with a colour-blindness simulator.
- Publish 0.1.0 to the Visual Studio Marketplace and Open VSX.

## Versions

- Versions follow [semantic versioning](https://semver.org/).
- Below 1.0.0, a breaking change or a new feature is a new minor version, and a fix is a patch. A breaking change is marked **Breaking** in `CHANGELOG.md`, with what to do about it.
- 1.0.0 is a deliberate step, not an automatic one. We take it when the things people depend on (comment syntax, setting names, and command IDs) are settled, new features have had real use, and we are willing to keep them.
- From 1.0.0, a breaking change is a new major version, a new feature is a minor version, and a fix is a patch.

## Next

- **Proposed:** an ignore list in settings, for words that are fine in your context.
- **Proposed:** fewer false matches in phrases such as "kind of", "response time", and "child process". This would depart from how the original word list is matched.

## Not planned

- Pronoun or job-title checks. [Alex Linter (Continued)](https://github.com/philsherry/vscode-alex-continued) covers that kind of finding.
- Suggested replacement words or one-click fixes. They would encourage swapping words to even up the counts, in place of writing better.
- Languages other than English. The word lists and the research behind them are English.
