var vscode = require("vscode");
var findCodedWords = require("./matcher").findCodedWords;
var config = require("./config.json");
var maskMarkdown = require("./markdown").maskMarkdown;

var femaleColour = null;
var maleColour = null;

var applyAndCountColours = function(editor, colour, matches)
{
    var decorations = matches.map(function(match)
    {
        return {
            range: new vscode.Range(
                editor.document.positionAt(match.start),
                editor.document.positionAt(match.end))
        };
    });

    editor.setDecorations(colour, decorations);

    return decorations.length;
}

var genderDecode = function()
{
    var editor = vscode.window.activeTextEditor;
    if (!editor)
    {
        return;
    }

    var text = editor.document.getText();
    if (editor.document.languageId === "markdown")
    {
        text = maskMarkdown(text);
    }

    var matches = findCodedWords(text);
    var female = applyAndCountColours(editor, femaleColour,
        matches.filter(function(match) { return match.coding === "female"; }));
    var male = applyAndCountColours(editor, maleColour,
        matches.filter(function(match) { return match.coding === "male"; }));

    var message = "";

    if (female == male)
    {
        message += "Gender neutral";
    } else if (female > male)
    {
        message += "Feminine-coded";
    } else
    {
        message += "Masculine-coded";
    }

    message += ": " + female + " feminine-coded words, " + male + " masculine-coded words";

    vscode.window.showInformationMessage(message);
}

var clearGenderDecode = function()
{
    var editor = vscode.window.activeTextEditor;
    if (!editor)
    {
        return;
    }

    editor.setDecorations(femaleColour, []);
    editor.setDecorations(maleColour, []);
}

var createColour = function(colour)
{
    return vscode.window.createTextEditorDecorationType({
        backgroundColor: colour
    });
}

function activate(context)
{
    femaleColour = createColour(config.colours.female);
    maleColour = createColour(config.colours.male);

    context.subscriptions.push(
        vscode.commands.registerCommand('extension.genderDecode', genderDecode)
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('extension.clearGenderDecode', clearGenderDecode)
    );
}
exports.activate = activate;

function deactivate() {
    clearGenderDecode();
}
exports.deactivate = deactivate;