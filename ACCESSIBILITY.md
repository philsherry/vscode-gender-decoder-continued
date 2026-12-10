# Accessibility

This page covers two things: how accessible the extension is, and how it treats the words it checks.

## The extension itself

- The result is a standard VS Code notification with the verdict and both counts as text.
- Nothing flashes or moves, and both commands run from the keyboard.

**How highlights work:**

- Words get an outline, not a fill, so text keeps the colours and contrast of your theme.
- Feminine-coded words have a dashed outline and masculine-coded words a dotted one, so the two do not rely on colour. Both are the same width, so neither looks more important.
- The default outline colours have at least 4.5:1 contrast against the default dark, light, and high contrast backgrounds. You can change them with `genderDecoder.femaleBorder` and `genderDecoder.maleBorder` in `workbench.colorCustomizations`.

- The Problems panel and hover text list each coded word and say which way its coding leans, and `F8` steps through them. The extension marks them as information, not warnings, and VS Code draws its information underline beneath them.
- After you edit a decoded document, the extension checks the entries again once you stop typing, so they point at the right lines. The extension does not repeat the verdict notification, so it does not interrupt you while you write.
- Each entry ends with a full stop. Without one, VoiceOver can run straight from the message into the line and column numbers, as if they were one sentence.
- Lists use the Oxford comma ("disability, language, or harm"), which gives a screen reader a pause between the last two items.

**Known barriers:**

- Outlines are quieter than filled highlights and can be easier to miss.
- Other themes may reduce the outline contrast.

**Tested so far,** on 10 December 2026:

- VoiceOver on macOS, with the entries in the Problems panel.
- The high contrast dark and light themes. The dashed and dotted outlines show in both.
- Greyscale. Dashed and dotted outlines are still easy to tell apart.

It works with VoiceOver and NVDA.

## The comments that silence a finding

Many tools, such as ESLint and alex, use `disable` and `enable` comments. In alex, `disable invalid` is a real example, as `invalid` is the name of the rule that flags "disabled".

This extension uses its own pair, `ignore:` and `resume:`. It isn't that we think "disabled" is a bad word, far from it. We avoid `disable` and `enable` because they can cause confusion, and so add cognitive overload: the reader has to work out what the comment switches off.

What we don't use:

```markdown
<!--alex disable invalid-->
<!--alex enable invalid-->
```

A reader can take `disable invalid` as an instruction about disabled people, in a tool for writing about people with care.

What we use:

```markdown
<!--decoder ignore: support -- the name of a team-->
Ask the Support team.
<!--decoder resume: support-->
```

You have one way to do it, each comment says what happens next, and the reason stays in the file for whoever reads it later.

## The words it checks

A highlight is not a mistake. The lists come from research on how people read job advertisements, and they describe wording, not people. You decide what stays in your writing, and in Markdown you can silence a word, with a reason.

## Reporting a barrier

If something about the extension or these docs is hard to use, open an issue and say what got in the way. You do not need to know how to fix it.
