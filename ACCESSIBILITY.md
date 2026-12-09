# Accessibility

This page covers two things: how accessible the extension is, and how it treats the words it checks.

## The extension itself

- The result is a standard VS Code notification with the verdict and both counts as text.
- Nothing flashes or moves, and both commands run from the keyboard.

**Known barriers:**

- Highlights tell feminine-coded and masculine-coded words apart by colour alone. There is no text label, hover message or Problems entry.
- In dark themes, highlighted text is hard to read. With text colour `#d4d4d4`, contrast is 1.6:1 on the pink highlight and 2.1:1 on the blue, below the 4.5:1 that [WCAG 2.2 level AA](https://www.w3.org/TR/WCAG22/#contrast-minimum) asks for. With black text in a light theme it is 8.9:1 and 6.8:1.
- The highlight colours do not change with your theme, and there is no setting for them.

These figures are calculated from the colour values, not measured on screen.

**Not yet verified:** the extension has not been tested with a screen reader.

## The words it checks

A highlight is not a mistake. The lists come from research on how job advertisements are read, and they describe wording, not people. You decide what stays in your writing.

## Reporting a barrier

If something about the extension or these docs is hard to use, open an issue and say what got in the way. You do not need to know how to fix it.
