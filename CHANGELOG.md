# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added

- Each coded word is listed in the Problems panel and hover text, so it can be reached by screen reader and keyboard.

### Changed

- Words are outlined, dashed for feminine-coded and dotted for masculine-coded, in place of solid pink and blue fills. Text keeps your theme's colours.
- Outline colours suit dark, light and high contrast themes, and can be changed in `workbench.colorCustomizations`.
- Continued as "Gender Decoder (Continued)" with a new icon.
- Command IDs are now `genderDecoder.decode` and `genderDecoder.clear`, so the original extension can be installed alongside.
- Needs VS Code 1.74 or later.

### Fixed

- Highlights no longer disappear when you switch tabs and come back.
- "impulsive" is now flagged.
- "sharp" and "SharePoint" are no longer flagged.
- "Clear Gender Decode" works before the first decode.
- Code, `<q>` quotes, HTML and link addresses in Markdown are no longer counted.
- Front matter in Markdown is no longer counted, apart from its title and lede.
- Footnote text is counted.

## 0.0.4

The last release by Chris Alexander.
