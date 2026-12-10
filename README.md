# Gender Decoder (Continued)

![Gender Decoder (Continued): which way does your writing lean? A VS Code extension for job adverts, and any text. The words support and together have dashed outlines, for feminine-coded; confident and competitive have dotted outlines, for masculine-coded.](media/social-preview.png)

Highlights masculine-coded and feminine-coded words in your writing, and says which way the text leans. Its first job was job advertisements, and it works on any text.

> **This continues other people's work.** It picks up [GenderDecoder](https://github.com/chrisalexander/GenderDecoder) by Chris Alexander, which hasn't changed since March 2017. See [Acknowledgements](#credit).

## What's new since the original

- Feminine-coded and masculine-coded words have different outlines, so you do not need colour to tell them apart, and the colours suit dark, light, and high contrast themes.
- The Problems panel and hover text list every coded word, and you can step through them with `F8`.
- Code, quotes, HTML, and link addresses in Markdown are not counted.
- "impulsive" is now found, and "sharp" and "SharePoint" are no longer flagged.
- Highlights stay put when you switch tabs.

![An example job advertisement in VS Code with the Problems panel below it. The feminine-coded words supportive, together, support, share, and trust have dashed outlines. The masculine-coded words confident, lead, decisions, and competitive have dotted outlines. Words in the quoted phrase, the link address, and the code have no outline. The Problems panel lists all nine, each saying which way its coding leans, with its line and column.](media/screenshot.png)
- Comments in Markdown can silence a word, with a reason.

## Installation

Search the Extensions view for `Gender Decoder (Continued)` and choose the one by `philsherry` ([Marketplace](https://marketplace.visualstudio.com/items?itemName=philsherry.gender-decoder-continued), [Open VSX](https://open-vsx.org/extension/philsherry/gender-decoder-continued)).

The original GenderDecoder can stay installed alongside it.

## Use

Open a file, then run one of these from the Command Palette:

- **Gender Decode** highlights the coded words (a dashed outline for feminine-coded, a dotted outline for masculine-coded) and shows the count of each. After that, the results keep up with your edits, soon after you stop typing.
- **Clear Gender Decode** removes the outlines and the Problems entries.

The Problems panel and hover text also list each word, and say which way its coding leans. Press `F8` to step through them from the keyboard.

The higher count makes the text feminine-coded or masculine-coded, and equal counts make it neutral.

To change the outline colours, set `genderDecoder.femaleBorder` and `genderDecoder.maleBorder` under `workbench.colorCustomizations`.

In Markdown files, the extension ignores code, `<q>` quotes, HTML, and link addresses.

To try it, open [examples/job-advert.md](examples/job-advert.md) and run **Gender Decode**. The [plain text copy](examples/job-advert.txt) shows what it counts when it skips nothing.

## What the results mean

The word lists come from research on job advertisements. A higher count describes the wording, not the author, and a single highlighted word is not a mistake to fix.

### Silencing a word in Markdown

Put the text between two comments, and say why after `--`. Give each comment its own line:

```markdown
<!--decoder ignore: support -- the name of a team-->
Ask the Support team.
<!--decoder resume: support-->
```

- The comments name words, spelled as they appear in your text, in any case. To name more than one, separate them with spaces or commas.
- Silenced words are not outlined, listed, or counted.
- A comment with no reason, no word, or no matching `resume:` silences nothing, and the extension reports it on its line.

See the example in [`examples/ignore-comment.md`](examples/ignore-comment.md). [ACCESSIBILITY.md](ACCESSIBILITY.md#the-comments-that-silence-a-finding) says why the comments use these words.

## Another continued extension

<img src="https://raw.githubusercontent.com/philsherry/vscode-alex-continued/main/media/icon.png" width="48" height="48" alt="">

[Alex Linter (Continued)](https://github.com/philsherry/vscode-alex-continued) flags insensitive or inconsiderate phrasing. Gender Decoder tells you which way a whole piece leans, while alex points at particular words and phrases. You can run both.

## Credit

- Chris Alexander wrote the original extension.
- Kat Matfield built the [Gender Decoder](https://gender-decoder.katmatfield.com/) web tool that this extension builds on.
- The word lists follow [lovedaybrooke/gender-decoder](https://github.com/lovedaybrooke/gender-decoder).
- The research is Gaucher, D., Friesen, J., and Kay, A. C. (2011). Evidence that gendered wording in job advertisements exists and sustains gender inequality. *Journal of Personality and Social Psychology*, 101(1), 109–128.

## Contributing and support

Read the [contributing guide](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md) before opening a pull request. For help, see [SUPPORT.md](.github/SUPPORT.md). For accessibility, see [ACCESSIBILITY.md](ACCESSIBILITY.md). The [roadmap](docs/ROADMAP.md) shows my plans, and [RESEARCH.md](docs/RESEARCH.md) gives the reasoning.

## Licence

[MIT](LICENSE).
