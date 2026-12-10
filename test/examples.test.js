// The files in examples/ are what people are pointed at to try the extension,
// so they have to behave as described.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { maskMarkdown } = require("../markdown");
const { findCodedWords } = require("../matcher");

const read = (name) => fs.readFileSync(path.join(__dirname, "..", "examples", name), "utf8");

const words = (source, text, coding) => findCodedWords(text)
    .filter((found) => found.coding === coding)
    .map((found) => source.slice(found.start, found.end));

const prose = {
    female: ["supportive", "together", "support", "share", "trust"],
    male: ["confident", "lead", "decisions", "competitive"]
};

test("the Markdown advert counts its title and prose, and nothing skipped", () => {
    const source = read("job-advert.md");
    const text = maskMarkdown(source);
    assert.deepStrictEqual(words(source, text, "female"), prose.female);
    assert.deepStrictEqual(words(source, text, "male"), prose.male);
});

test("the plain text advert counts what Markdown would skip", () => {
    const source = read("job-advert.txt");
    assert.strictEqual(source, read("job-advert.md"));
    assert.ok(words(source, source, "female").length > prose.female.length);
    assert.ok(words(source, source, "male").length > prose.male.length);
});

test("the comments example silences only what is between its comments", () => {
    const { parseSuppressions } = require("../suppressions");
    const source = read("ignore-comment.md");
    const { silenced, problems } = parseSuppressions(source, "decoder");
    assert.deepStrictEqual(problems, []);
    const counted = findCodedWords(maskMarkdown(source)).map(({ start, end }) => ({
        word: source.slice(start, end).toLowerCase(), start
    }));
    const support = counted.filter((found) => found.word === "support");
    assert.strictEqual(support.length, 3);
    assert.strictEqual(support.filter(({ start }) =>
        silenced.some((s) => start >= s.start && start < s.end)).length, 1);
});
