const test = require("node:test");
const assert = require("node:assert");
const { findCodedWords } = require("../matcher");

const words = (text, coding) =>
    findCodedWords(text)
        .filter((m) => m.coding === coding)
        .map((m) => text.slice(m.start, m.end));

test("flags impulsive as masculine-coded", () => {
    assert.deepStrictEqual(words("An impulsive hire", "male"), ["impulsive"]);
});

test("flags share and sharing but not sharp", () => {
    assert.deepStrictEqual(words("Sharp people share, sharing", "female"), ["share", "sharing"]);
});

test("ignores SharePoint", () => {
    assert.deepStrictEqual(findCodedWords("We use SharePoint."), []);
});

test("keeps hyphenated coded words whole", () => {
    assert.deepStrictEqual(words("self-reliant and head-strong", "male"), ["self-reliant", "head-strong"]);
    assert.deepStrictEqual(words("co-operative, inter-personal", "female"), ["co-operative", "inter-personal"]);
});

test("splits other hyphenated words", () => {
    assert.deepStrictEqual(words("decision-making", "male"), ["decision"]);
    assert.deepStrictEqual(words("a well-connected team", "female"), ["connected"]);
});

test("counts a word once when two stems match it", () => {
    assert.strictEqual(findCodedWords("dominant").length, 1);
});

test("ignores stems in the middle of a word", () => {
    assert.deepStrictEqual(findCodedWords("mislead unkind"), []);
});
