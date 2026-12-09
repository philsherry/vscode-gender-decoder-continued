# Gender Decoder (Continued)

Highlights masculine-coded and feminine-coded words in your writing, and says which way the text leans. It was designed for job advertisements, and works on any text.

> **This continues other people's work.** It picks up [GenderDecoder](https://github.com/chrisalexander/GenderDecoder) by Chris Alexander, which hasn't changed since March 2017. See [Acknowledgements](#acknowledgements).

![A document with feminine-coded and masculine-coded words highlighted in two colours](media/screenshot.png)

## Use

Open a file, then run one of these from the Command Palette:

- **Gender Decode** highlights the coded words (pink for feminine-coded, blue for masculine-coded) and shows the count of each.
- **Clear Gender Decode** removes the highlights.

The text is called feminine-coded or masculine-coded according to which count is higher, and neutral when they are equal.

In Markdown files, code, `<q>` quotes, HTML and link addresses are ignored.

## What the result means

The word lists come from research on job advertisements. A higher count describes the wording, not the author, and a single highlighted word is not a mistake to fix.

## Acknowledgements

- Chris Alexander wrote the original extension.
- Kat Matfield built the [Gender Decoder](https://gender-decoder.katmatfield.com/) web tool it is based on.
- The word lists follow [lovedaybrooke/gender-decoder](https://github.com/lovedaybrooke/gender-decoder).
- The research is Gaucher, D., Friesen, J., and Kay, A. C. (2011). Evidence that gendered wording in job advertisements exists and sustains gender inequality. *Journal of Personality and Social Psychology*, 101(1), 109–128.

## Contributing and support

Read the [contributing guide](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md) before opening a pull request. For help, see [SUPPORT.md](.github/SUPPORT.md). For accessibility, see [ACCESSIBILITY.md](ACCESSIBILITY.md). What is planned is in the [roadmap](docs/ROADMAP.md), and the reasoning in [RESEARCH.md](docs/RESEARCH.md).

## Licence

[MIT](LICENSE).
