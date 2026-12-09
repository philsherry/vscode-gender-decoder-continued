const test = require("node:test");
const assert = require("node:assert");
const Module = require("node:module");

// A stand-in for the parts of the VS Code API the extension uses.
const commands = {};
const listeners = {};
const diagnostics = new Map();
const makeEditor = (name, text) => ({
    decorations: [],
    document: { uri: name, languageId: "plaintext", getText: () => text, positionAt: (i) => i },
    setDecorations(type, ranges) { this.decorations.push(ranges.length); }
});
const vscode = {
    Range: class { constructor(start, end) { this.start = start; this.end = end; } },
    Diagnostic: class { constructor(range, message, severity) { Object.assign(this, { range, message, severity }); } },
    DiagnosticSeverity: { Error: 0, Warning: 1, Information: 2, Hint: 3 },
    ThemeColor: class {},
    languages: {
        createDiagnosticCollection: () => ({
            set: (uri, list) => diagnostics.set(uri, list),
            delete: (uri) => diagnostics.delete(uri),
            dispose() {}
        })
    },
    window: {
        activeTextEditor: undefined,
        createTextEditorDecorationType: () => ({ dispose() {} }),
        showInformationMessage() {},
        onDidChangeVisibleTextEditors: (f) => { listeners.visible = f; }
    },
    workspace: { onDidCloseTextDocument: (f) => { listeners.close = f; } },
    commands: { registerCommand: (name, f) => { commands[name] = f; } }
};
const load = Module._load;
Module._load = (request, ...rest) => request === "vscode" ? vscode : load(request, ...rest);
require("../extension").activate({ subscriptions: [] });

const decode = (name) => {
    const editor = makeEditor(name, "We support and lead.");
    vscode.window.activeTextEditor = editor;
    commands["genderDecoder.decode"]();
    return editor;
};

test("names each coded word as information, in the order it appears", () => {
    decode("a");
    assert.deepStrictEqual(diagnostics.get("a").map((d) => [d.message, d.severity, d.source]), [
        ["\"support\" is feminine-coded", 2, "Gender Decoder"],
        ["\"lead\" is masculine-coded", 2, "Gender Decoder"]
    ]);
});

test("clearing removes the entries", () => {
    decode("b");
    commands["genderDecoder.clear"]();
    assert.strictEqual(diagnostics.has("b"), false);
});

test("closing a document removes its entries", () => {
    const editor = decode("c");
    listeners.close(editor.document);
    assert.strictEqual(diagnostics.has("c"), false);
});

test("outlines come back when a decoded document is shown again", () => {
    const { document } = decode("d");
    const reopened = makeEditor("d", "");
    reopened.document = document;
    listeners.visible([reopened]);
    assert.deepStrictEqual(reopened.decorations, [1, 1]);
});
