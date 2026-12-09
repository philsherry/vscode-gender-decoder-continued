# Accessibility

This page covers two things: how accessible the extension is, and how it treats the words it checks.

## The extension itself

- The result is a standard VS Code notification with the verdict and both counts as text.
- Nothing flashes or moves, and both commands run from the keyboard.

**How highlights work:**

- Words are outlined, not filled, so text keeps the colours and contrast of your theme.
- Feminine-coded words have a dashed outline and masculine-coded words a dotted one, so the two do not rely on colour. Both are the same width, so neither looks more important.
- The default outline colours have at least 4.5:1 contrast against the default dark, light and high contrast backgrounds. You can change them with `genderDecoder.femaleBorder` and `genderDecoder.maleBorder` in `workbench.colorCustomizations`.

- Each coded word is listed in the Problems panel and hover text, saying which way it is coded, and `F8` steps through them. They are marked as information, not warnings, and VS Code draws its information underline beneath them.

**Known barriers:**

- Outlines are quieter than filled highlights and can be easier to miss.
- Other themes may reduce the outline contrast.

**Not yet verified:** the extension has not been tested with a screen reader.

## The words it checks

A highlight is not a mistake. The lists come from research on how job advertisements are read, and they describe wording, not people. You decide what stays in your writing.

## Reporting a barrier

If something about the extension or these docs is hard to use, open an issue and say what got in the way. You do not need to know how to fix it.
