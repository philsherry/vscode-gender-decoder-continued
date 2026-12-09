# Roadmap

What we are aiming for. The reasoning is in [RESEARCH.md](RESEARCH.md). Where a choice has not been made, it is marked **Proposed**.

## First release

- Test with VoiceOver and NVDA.
- Check the two outline styles with a colour-blindness simulator.
- Say in the README what the result cannot tell you.
- Publish 0.1.0 to the Visual Studio Marketplace and Open VSX.

## Next

- **Proposed:** an ignore list in settings, for words that are fine in your context.
- **Proposed:** comments in Markdown that silence named words, in the same shape as alex's: `<!--decoder disable challenge-->` and `<!--decoder enable challenge-->`. Each pair needs a reason in an ordinary comment just above it, and a pair missing its reason or closing comment silences nothing. The idea of requiring both comes from `require-description` and `disable-enable-pair` in [eslint-plugin-eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments).
- **Proposed:** fewer false matches in phrases such as "kind of", "response time" and "child process". This would depart from how the original word list is matched.
- **Proposed:** check again on save, so results keep up with your edits.

## Not planned

- Pronoun or job-title checks. [Alex Linter (Continued)](https://github.com/philsherry/vscode-alex-continued) covers that kind of finding.
- Suggested replacement words or one-click fixes. They would encourage swapping words to even up the counts, in place of writing better.
- Languages other than English. The word lists and the research behind them are English.
