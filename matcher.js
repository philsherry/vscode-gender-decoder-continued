// Finds gender-coded words the way the upstream Gender Decoder does:
// https://github.com/lovedaybrooke/gender-decoder
const prefixes = require("./prefixes.json");

const codingOf = (word) => {
    if (prefixes.exceptions.includes(word)) {
        return null;
    }
    return ["female", "male"].find((coding) =>
        prefixes[coding].some((stem) => word.startsWith(stem))) || null;
};

// A word starting with a hyphenated stem (self-reliant) is one word.
// Any other hyphenated word (decision-making) is checked part by part.
const hyphenatedStems = prefixes.female.concat(prefixes.male)
    .filter((stem) => stem.includes("-"));

const splitHyphens = (token, start) => {
    const lower = token.toLowerCase();
    if (hyphenatedStems.some((stem) => lower.startsWith(stem))) {
        return [{ word: token, start }];
    }
    return Array.from(token.matchAll(/[^-]+/g), (part) =>
        ({ word: part[0], start: start + part.index }));
};

const findCodedWords = (text) =>
    Array.from(text.matchAll(/[A-Za-z0-9][A-Za-z0-9-]*/g))
        .flatMap((match) => splitHyphens(match[0], match.index))
        .map(({ word, start }) =>
            ({ start, end: start + word.length, coding: codingOf(word.toLowerCase()) }))
        .filter((match) => match.coding);

module.exports = { findCodedWords };
