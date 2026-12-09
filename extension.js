const vscode = require("vscode");
const { maskMarkdown } = require("./markdown");
const { findCodedWords } = require("./matcher");
const { styles } = require("./highlights");

const codings = ["female", "male"];
const labels = { female: "feminine-coded", male: "masculine-coded" };

function activate(context) {
    const highlights = {};
    codings.forEach((coding) => {
        highlights[coding] = vscode.window.createTextEditorDecorationType({
            ...styles[coding],
            borderColor: new vscode.ThemeColor(styles[coding].borderColor)
        });
        context.subscriptions.push(highlights[coding]);
    });

    // Outlines are only visible. The same words go to the Problems panel and
    // hover text, where a screen reader and the keyboard (F8) can reach them.
    const diagnostics = vscode.languages.createDiagnosticCollection("genderDecoder");
    context.subscriptions.push(diagnostics);
    const decoded = new Map();

    const outline = (editor, ranges) => {
        codings.forEach((coding) => editor.setDecorations(highlights[coding], ranges
            .filter((found) => found.coding === coding)
            .map((found) => found.range)));
    };

    const decode = () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const { document } = editor;
        const source = document.getText();
        const text = document.languageId === "markdown" ? maskMarkdown(source) : source;
        const found = findCodedWords(text).map(({ start, end, coding }) => ({
            coding,
            word: source.slice(start, end),
            range: new vscode.Range(document.positionAt(start), document.positionAt(end))
        }));

        decoded.set(document, found);
        outline(editor, found);
        diagnostics.set(document.uri, found.map(({ word, coding, range }) => {
            // Information, not a warning: a coded word is not a mistake.
            const entry = new vscode.Diagnostic(range, `"${word}" is ${labels[coding]}`,
                vscode.DiagnosticSeverity.Information);
            entry.source = "Gender Decoder";
            return entry;
        }));

        const [female, male] = codings.map((coding) =>
            found.filter((entry) => entry.coding === coding).length);
        const verdict = female === male ? "Gender neutral"
            : female > male ? "Feminine-coded" : "Masculine-coded";

        vscode.window.showInformationMessage(
            `${verdict}: ${female} feminine-coded words, ${male} masculine-coded words`);
    };

    const forget = (document) => {
        decoded.delete(document);
        diagnostics.delete(document.uri);
    };

    const clear = () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            outline(editor, []);
            forget(editor.document);
        }
    };

    context.subscriptions.push(
        vscode.commands.registerCommand("genderDecoder.decode", decode),
        vscode.commands.registerCommand("genderDecoder.clear", clear),
        vscode.workspace.onDidCloseTextDocument(forget),
        // VS Code drops decorations when an editor is hidden.
        vscode.window.onDidChangeVisibleTextEditors((editors) => editors
            .filter((editor) => decoded.has(editor.document))
            .forEach((editor) => outline(editor, decoded.get(editor.document))))
    );
}

module.exports = { activate };
