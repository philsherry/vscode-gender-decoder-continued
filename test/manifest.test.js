const test = require("node:test");
const assert = require("node:assert");
const manifest = require("../package.json");

// The original can be installed too, with commands of the same names
test("every command says which extension it belongs to", () => {
    for (const command of manifest.contributes.commands) {
        assert.strictEqual(command.category, manifest.displayName, command.command);
    }
});

// .vscodeignore is an allow-list, so a new module is left out unless named
test("every module the extension loads is packaged", () => {
    const fs = require("node:fs");
    const path = require("node:path");
    const root = path.join(__dirname, "..");
    const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
    const allowed = read(".vscodeignore").split(/\r?\n/);
    const files = ["extension.js", "markdown.js", "matcher.js", "highlights.js", "suppressions.js"];
    for (const file of files.filter((name) => fs.existsSync(path.join(root, name)))) {
        for (const [, name] of read(file).matchAll(/require\("\.\/([\w.-]+)"\)/g)) {
            const target = name.endsWith(".json") ? name : `${name}.js`;
            assert.ok(allowed.includes(`!${target}`), `.vscodeignore allows ${target}`);
        }
    }
});
