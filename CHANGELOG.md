# Changelog

This file lists all notable changes. It follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

## [0.1.0] - 2026-12-10

### Added

- Each coded word is listed in the Problems panel and hover text, so it can be reached by screen reader and keyboard.
- Once you have run Gender Decode, the results are checked again after you edit, until you clear them.
- Comments in Markdown that silence named words, with a required reason. A comment that does nothing is listed as a warning, and says why.

### Changed

- Words are outlined, dashed for feminine-coded and dotted for masculine-coded, in place of solid pink and blue fills. Text keeps your theme's colours.
- Outline colours suit dark, light, and high contrast themes, and can be changed in `workbench.colorCustomizations`.
- Continued as "Gender Decoder (Continued)" with a new icon.
- Command IDs are now `genderDecoder.decode` and `genderDecoder.clear`, so the original extension can be installed alongside.
- Commands are listed as "Gender Decoder (Continued)" in the Command Palette, so you can tell them from the original's.
- Needs VS Code 1.74 or later.

### Fixed

- Highlights no longer disappear when you switch tabs and come back.
- "impulsive" is now flagged.
- "sharp" and "SharePoint" are no longer flagged.
- "Clear Gender Decode" works before the first decode.
- Code, `<q>` quotes, HTML, and link addresses in Markdown are no longer counted.
- Front matter in Markdown is no longer counted, apart from its title and lede.
- Footnote text is counted.

## 0.0.4

The last release by Chris Alexander.
