const vscode = require("vscode");
const { maskMarkdown } = require("./markdown");
const { findCodedWords } = require("./matcher");
const { styles } = require("./highlights");
const { parseSuppressions } = require("./suppressions");

const codings = ["female", "male"];
const labels = { female: "feminine-coded", male: "masculine-coded" };
// How long typing has to stop before a decoded document is checked again
const pause = 500;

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
    const waiting = new Map();

    const outline = (editor, ranges) => {
        codings.forEach((coding) => editor.setDecorations(highlights[coding], ranges
            .filter((found) => found.coding === coding)
            .map((found) => found.range)));
    };

    const outlineEvery = (document, ranges, editors) => editors
        .filter((editor) => editor.document === document)
        .forEach((editor) => outline(editor, ranges));

    const check = (document) => {
        const source = document.getText();
        const isMarkdown = document.languageId === "markdown";
        const { silenced, problems } = isMarkdown
            ? parseSuppressions(source, "decoder") : { silenced: [], problems: [] };
        const rangeOf = (start, end) =>
            new vscode.Range(document.positionAt(start), document.positionAt(end));
        const found = findCodedWords(isMarkdown ? maskMarkdown(source) : source)
            .filter(({ start, end }) => !silenced.some((s) =>
                s.name === source.slice(start, end).toLowerCase() && start >= s.start && start < s.end))
            .map(({ start, end, coding }) => ({
                coding,
                word: source.slice(start, end),
                range: rangeOf(start, end)
            }));

        const entryFor = (range, message, severity) => {
            const entry = new vscode.Diagnostic(range, message, severity);
            entry.source = "Gender Decoder";
            return entry;
        };

        decoded.set(document, found);
        // A comment that does nothing is a mistake, so it is a warning. A coded
        // word is not, so it is information.
        diagnostics.set(document.uri, problems
            .map(({ start, end, message }) =>
                entryFor(rangeOf(start, end), message, vscode.DiagnosticSeverity.Warning))
            .concat(found.map(({ word, coding, range }) =>
                entryFor(range, `"${word}" is ${labels[coding]}.`, vscode.DiagnosticSeverity.Information))));
        return found;
    };

    const stopWaiting = (document) => {
        clearTimeout(waiting.get(document));
        waiting.delete(document);
    };

    const decode = () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        stopWaiting(editor.document);
        const found = check(editor.document);
        outline(editor, found);
        outlineEvery(editor.document, found, vscode.window.visibleTextEditors);

        const [female, male] = codings.map((coding) =>
            found.filter((entry) => entry.coding === coding).length);
        const verdict = female === male ? "Gender neutral"
            : female > male ? "Feminine-coded" : "Masculine-coded";

        vscode.window.showInformationMessage(
            `${verdict}: ${female} feminine-coded words, ${male} masculine-coded words`);
    };

    // Keeps the outlines and messages where the words are. No verdict here: a
    // notification after every pause would interrupt, and be read aloud.
    const recheck = ({ document, contentChanges }) => {
        if (!decoded.has(document) || contentChanges.length === 0) {
            return;
        }
        stopWaiting(document);
        waiting.set(document, setTimeout(() => {
            waiting.delete(document);
            outlineEvery(document, check(document), vscode.window.visibleTextEditors);
        }, pause));
    };

    const forget = (document) => {
        stopWaiting(document);
        decoded.delete(document);
        diagnostics.delete(document.uri);
    };

    const clear = () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            outline(editor, []);
            outlineEvery(editor.document, [], vscode.window.visibleTextEditors);
            forget(editor.document);
        }
    };

    context.subscriptions.push(
        vscode.commands.registerCommand("genderDecoder.decode", decode),
        vscode.commands.registerCommand("genderDecoder.clear", clear),
        vscode.workspace.onDidCloseTextDocument(forget),
        vscode.workspace.onDidChangeTextDocument(recheck),
        { dispose: () => waiting.forEach(clearTimeout) },
        // VS Code drops decorations when an editor is hidden.
        vscode.window.onDidChangeVisibleTextEditors((editors) => editors
            .filter((editor) => decoded.has(editor.document))
            .forEach((editor) => outline(editor, decoded.get(editor.document))))
    );
}

module.exports = { activate };
