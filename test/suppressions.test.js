// One pair of comments, with a reason, silences named words.
const test = require("node:test");
const assert = require("node:assert");
const { parseSuppressions } = require("../suppressions");

const IGNORE = "<!--decoder ignore: support -- it is the name of the team-->";
const BARE = "<!--decoder ignore: support-->";
const RESUME = "<!--decoder resume: support-->";
const parse = (...lines) => parseSuppressions(lines.join("\n"), "decoder");
const messages = (...lines) => parse(...lines).problems.map((p) => p.message);

test("a reason, ignore: and resume: silence the words between them", () => {
    const { silenced, problems } = parse(IGNORE, "We support you.", RESUME);
    assert.deepStrictEqual(problems, []);
    assert.deepStrictEqual(silenced.map((s) => s.name), ["support"]);
});

test("a comment with no reason, no name, or no resume: silences nothing and says why", () => {
    assert.deepStrictEqual(messages(BARE, RESUME),
        ["This \"ignore:\" comment does nothing. Say why, after -- and before the end of the comment."]);
    assert.deepStrictEqual(messages("<!--decoder ignore: -- why-->"),
        ["This \"ignore:\" comment does nothing. Say what it covers."]);
    assert.deepStrictEqual(messages(IGNORE),
        ["This \"ignore:\" comment does nothing for \"support\". Add <!--decoder resume: support--> where checking should start again."]);
    assert.deepStrictEqual(messages(RESUME), ["This \"resume:\" comment has no \"ignore:\" before it."]);
    for (const lines of [[BARE, RESUME], [IGNORE]]) {
        assert.deepStrictEqual(parse(...lines).silenced, []);
    }
});

test("disable, enable and a missing colon are reported", () => {
    for (const old of ["disable support", "enable support", "ignore support", "disable: support"]) {
        assert.strictEqual(parse(`<!--decoder ${old}-->`).problems.length, 1, old);
    }
});

test("comments shown as code, and alex's comments, are left alone", () => {
    assert.deepStrictEqual(parse("```", "<!--decoder disable x-->", "```", "`<!--decoder disable x-->`").problems, []);
    assert.deepStrictEqual(parse("<!--alex disable x-->").problems, []);
});
