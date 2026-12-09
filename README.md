# Gender Decoder (Continued)

![Gender Decoder (Continued): which way does your writing lean? A VS Code extension for job adverts, and any text. The words support and together have dashed outlines, for feminine-coded; confident and competitive have dotted outlines, for masculine-coded.](media/social-preview.png)

Highlights masculine-coded and feminine-coded words in your writing, and says which way the text leans. It was designed for job advertisements, and works on any text.

> **This continues other people's work.** It picks up [GenderDecoder](https://github.com/chrisalexander/GenderDecoder) by Chris Alexander, which hasn't changed since March 2017. See [Acknowledgements](#acknowledgements).

## What's new since the original

- Feminine-coded and masculine-coded words have different outlines, so you do not need colour to tell them apart, and the colours suit dark, light and high contrast themes.
- Every coded word is listed in the Problems panel and hover text, and you can step through them with `F8`.
- Code, quotes, HTML and link addresses in Markdown are not counted.
- "impulsive" is now found, and "sharp" and "SharePoint" are no longer flagged.
- Highlights stay put when you switch tabs.

![A short job advertisement in VS Code. Words such as support and together have dashed outlines, words such as confident and competitive have dotted outlines, and a message gives the verdict and both counts.](media/screenshot.png)

## Use

Open a file, then run one of these from the Command Palette:

- **Gender Decode** highlights the coded words (a dashed outline for feminine-coded, a dotted outline for masculine-coded) and shows the count of each.
- **Clear Gender Decode** removes the outlines and the Problems entries.

Each word is also listed in the Problems panel and in its hover text, saying which way it is coded. Press `F8` to step through them from the keyboard.

The text is called feminine-coded or masculine-coded according to which count is higher, and neutral when they are equal.

To change the outline colours, set `genderDecoder.femaleBorder` and `genderDecoder.maleBorder` under `workbench.colorCustomizations`.

In Markdown files, code, `<q>` quotes, HTML and link addresses are ignored.

## What the result means

The word lists come from research on job advertisements. A higher count describes the wording, not the author, and a single highlighted word is not a mistake to fix.

## Another continued extension

<img src="https://raw.githubusercontent.com/philsherry/vscode-alex-continued/main/media/icon.png" width="48" height="48" alt="">

[Alex Linter (Continued)](https://github.com/philsherry/vscode-alex-continued) flags insensitive or inconsiderate phrasing. Gender Decoder tells you which way a whole piece leans, while alex points at particular words and phrases. You can run both.

## Acknowledgements

- Chris Alexander wrote the original extension.
- Kat Matfield built the [Gender Decoder](https://gender-decoder.katmatfield.com/) web tool it is based on.
- The word lists follow [lovedaybrooke/gender-decoder](https://github.com/lovedaybrooke/gender-decoder).
- The research is Gaucher, D., Friesen, J., and Kay, A. C. (2011). Evidence that gendered wording in job advertisements exists and sustains gender inequality. *Journal of Personality and Social Psychology*, 101(1), 109–128.

## Contributing and support

Read the [contributing guide](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md) before opening a pull request. For help, see [SUPPORT.md](.github/SUPPORT.md). For accessibility, see [ACCESSIBILITY.md](ACCESSIBILITY.md). What is planned is in the [roadmap](docs/ROADMAP.md), and the reasoning in [RESEARCH.md](docs/RESEARCH.md).

## Licence

[MIT](LICENSE).
