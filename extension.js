const vscode = require("vscode");
const config = require("./config.json");
const { maskMarkdown } = require("./markdown");
const { findCodedWords } = require("./matcher");

const codings = ["female", "male"];

function activate(context) {
    const highlights = {};
    codings.forEach((coding) => {
        highlights[coding] = vscode.window.createTextEditorDecorationType({
            backgroundColor: config.colours[coding]
        });
        context.subscriptions.push(highlights[coding]);
    });

    const decode = () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const { document } = editor;
        const text = document.languageId === "markdown"
            ? maskMarkdown(document.getText())
            : document.getText();
        const matches = findCodedWords(text);

        const [female, male] = codings.map((coding) => {
            const ranges = matches
                .filter((match) => match.coding === coding)
                .map(({ start, end }) => new vscode.Range(
                    document.positionAt(start), document.positionAt(end)));
            editor.setDecorations(highlights[coding], ranges);
            return ranges.length;
        });

        const verdict = female === male ? "Gender neutral"
            : female > male ? "Feminine-coded" : "Masculine-coded";

        vscode.window.showInformationMessage(
            `${verdict}: ${female} feminine-coded words, ${male} masculine-coded words`);
    };

    const clear = () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            codings.forEach((coding) => editor.setDecorations(highlights[coding], []));
        }
    };

    context.subscriptions.push(
        vscode.commands.registerCommand("genderDecoder.decode", decode),
        vscode.commands.registerCommand("genderDecoder.clear", clear)
    );
}

module.exports = { activate };
