const test = require("node:test");
const assert = require("node:assert");
const Module = require("node:module");

// A stand-in for the parts of the VS Code API the extension uses.
const commands = {};
const listeners = {};
const diagnostics = new Map();
const messages = [];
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
        visibleTextEditors: [],
        showInformationMessage: (message) => messages.push(message),
        onDidChangeVisibleTextEditors: (f) => { listeners.visible = f; }
    },
    workspace: {
        onDidCloseTextDocument: (f) => { listeners.close = f; },
        onDidChangeTextDocument: (f) => { listeners.change = f; }
    },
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
        ["\"support\" is feminine-coded.", 2, "Gender Decoder"],
        ["\"lead\" is masculine-coded.", 2, "Gender Decoder"]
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

// Messages left behind by an edit point at the wrong line
const edit = (editor, text) => {
    editor.document.getText = () => text;
    listeners.change({ document: editor.document, contentChanges: [{}] });
};

const typing = (t, name) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const editor = decode(name);
    vscode.window.visibleTextEditors = [editor];
    editor.decorations = [];
    messages.length = 0;
    return editor;
};

const entries = (name) => (diagnostics.get(name) || []).map((d) => d.message);

test("rechecks once typing pauses, without announcing the verdict again", (t) => {
    const editor = typing(t, "e");
    edit(editor, "We lea");
    t.mock.timers.tick(300);
    edit(editor, "We lead.");
    t.mock.timers.tick(300);
    assert.strictEqual(entries("e").length, 2);
    assert.deepStrictEqual(editor.decorations, []);

    t.mock.timers.tick(200);
    assert.deepStrictEqual(entries("e"), ["\"lead\" is masculine-coded."]);
    assert.deepStrictEqual(editor.decorations, [0, 1]);
    assert.deepStrictEqual(messages, []);
});

test("leaves a document alone until it has been decoded", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    edit(makeEditor("f", ""), "We lead.");
    t.mock.timers.tick(1000);
    assert.strictEqual(diagnostics.has("f"), false);
});

test("clearing stops a recheck that is waiting", (t) => {
    const editor = typing(t, "g");
    edit(editor, "We lead.");
    commands["genderDecoder.clear"]();
    t.mock.timers.tick(1000);
    assert.strictEqual(diagnostics.has("g"), false);
});

test("closing stops a recheck that is waiting", (t) => {
    const editor = typing(t, "h");
    edit(editor, "We lead.");
    listeners.close(editor.document);
    t.mock.timers.tick(1000);
    assert.strictEqual(diagnostics.has("h"), false);
});

test("clearing removes the outlines from every view of the document", () => {
    const editor = decode("i");
    const split = makeEditor("i", "");
    split.document = editor.document;
    vscode.window.visibleTextEditors = [editor, split];
    commands["genderDecoder.clear"]();
    assert.deepStrictEqual(split.decorations, [0, 0]);
});

const markdownEditor = (name, text) => {
    const editor = makeEditor(name, text);
    editor.document.languageId = "markdown";
    vscode.window.activeTextEditor = editor;
    commands["genderDecoder.decode"]();
};

test("silenced words are not listed or counted", () => {
    markdownEditor("ignored", "<!--decoder ignore: support -- team name-->\nSupport and lead.\n<!--decoder resume: support-->\n");
    assert.deepStrictEqual(diagnostics.get("ignored").map((d) => d.message), ["\"lead\" is masculine-coded."]);
    assert.strictEqual(messages.at(-1), "Masculine-coded: 0 feminine-coded words, 1 masculine-coded words");
});

test("a comment that does nothing is listed as a warning", () => {
    markdownEditor("broken", "<!--decoder disable support-->\nSupport.\n");
    assert.deepStrictEqual(diagnostics.get("broken").map((d) => d.severity), [1, 2]);
});

// The original threw when cleared before anything had been decoded
test("clearing works before the first decode", () => {
    vscode.window.activeTextEditor = makeEditor("never-decoded", "We support.");
    assert.doesNotThrow(() => commands["genderDecoder.clear"]());
});
