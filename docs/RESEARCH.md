# Research and decisions

Facts were checked on 9 December 2026.

## Why this project exists

[GenderDecoder](https://github.com/chrisalexander/GenderDecoder) by Chris Alexander was last changed in March 2017, at version 0.0.4.

## Where the word lists come from

[Issue #1 on the original](https://github.com/chrisalexander/GenderDecoder/issues/1) asks this. They are the word lists of [lovedaybrooke/gender-decoder](https://github.com/lovedaybrooke/gender-decoder) (`app/wordlists.py`), which implements Gaucher, Friesen and Kay (2011).

The original differed from them in three ways, all now fixed: `implusive` for `impulsive`, one `shar` stem for `share` and `sharin`, and no `sharepoint` exception.

## Matching

Words are matched by how they start. A hyphenated word is split unless it starts with a hyphenated stem. Unlike upstream, a word matching two stems (`dominant`) counts once, as the original extension did.

## Licence

The original declared MIT in `package.json` and had no licence file. One was added, keeping Chris Alexander's copyright.
