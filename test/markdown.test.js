const test = require("node:test");
const assert = require("node:assert");
const { maskMarkdown } = require("../markdown");

const masked = (text) => {
    const result = maskMarkdown(text);
    assert.strictEqual(result.length, text.length, "offsets must not move");
    return result.split(/\s+/).filter(Boolean).join(" ");
};

test("masks fenced code", () => {
    assert.strictEqual(masked("a\n```js\nlead\n```\nb"), "a b");
    assert.strictEqual(masked("a\n  ~~~~\n~~~\nlead\n~~~~\nb"), "a b");
});

test("masks an unclosed fence to the end", () => {
    assert.strictEqual(masked("a\n```\nlead\n\nsupport"), "a");
});

test("masks inline code", () => {
    assert.strictEqual(masked("a `lead` b ``x ` lead`` c"), "a b c");
});

test("leaves a lone backtick alone", () => {
    assert.strictEqual(masked("a ` lead\n\nsupport ` b"), "a ` lead support ` b");
});

test("masks <q> quotes", () => {
    assert.strictEqual(masked('a <q lang="en">lead\nthe team</q> b'), "a b");
});

test("keeps ordinary prose", () => {
    assert.strictEqual(masked("We lead \"and\" support."), "We lead \"and\" support.");
});

test("masks link and image targets but keeps their text", () => {
    assert.strictEqual(masked("[trust](https://x.com/lead) ![a](/lead.png)"), "[trust] ![a]");
    assert.strictEqual(masked("a <https://lead.com>\n[r]: /support\nb"), "a b");
});

test("masks comments, tags, scripts and styles", () => {
    assert.strictEqual(masked('a <!-- lead\nlead --> <a href="/champion">b</a>'), "a b");
    assert.strictEqual(masked("<script>\nlead\n</script> <style>.lead{}</style> c"), "c");
});

test("masks front matter, keeping the title and lede", () => {
    assert.strictEqual(masked("---\nlayout: lead\ntitle: Support us\nlede: \"We lead\"\ntags:\n  - community\n---\nb"),
        "Support us \"We lead\" b");
    assert.strictEqual(masked("---\r\nlayout: lead\r\ntitle: Support\r\n---\r\nb"), "Support b");
});

test("keeps text between rules that are not front matter", () => {
    assert.strictEqual(masked("a\n\n---\nlead\n---\n"), "a --- lead ---");
    assert.strictEqual(masked("---\nlead"), "--- lead");
});

test("masks indented code blocks", () => {
    assert.strictEqual(masked("a\n\n    lead\n\n    support\nb"), "a b");
    assert.strictEqual(masked("\tlead\n"), "");
    assert.strictEqual(masked("## a\n    lead"), "## a");
});

test("keeps indented prose that is not code", () => {
    assert.strictEqual(masked("a\n    lead"), "a lead");
    assert.strictEqual(masked("- a\n\n    lead\n\n    support\n\nb"), "- a lead support b");
    assert.strictEqual(masked("1. a\n\n    lead"), "1. a lead");
    assert.strictEqual(masked("[^1]: a\n\n    lead"), "[^1]: a lead");
    assert.strictEqual(masked("<span>x</span> lead"), "x lead");
});
