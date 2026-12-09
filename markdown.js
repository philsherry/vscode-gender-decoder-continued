// Blanks out the parts of Markdown that are not the author's own prose.
// Every other character keeps its position, so ranges still line up.
const skipped = [
    // Fenced code, to the matching fence or the end of the file.
    /^ {0,3}(`{3,}|~{3,})[^\n]*(?:\n[\s\S]*?(?:^ {0,3}\1[`~]*[ \t]*$|(?![\s\S]))|(?![\s\S]))/gm,
    // Inline code, which cannot cross a blank line.
    /(?<!`)(`+)(?!`)(?:(?!\n[ \t]*\n)[\s\S])*?(?<!`)\1(?!`)/g,
    // Comments.
    /<!--[\s\S]*?-->/g,
    // Quotes, scripts and styles, with their content.
    /<(q|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    // Link and image targets, reference definitions, autolinks and tags.
    /(?<=\])\((?:[^()\n]|\([^()\n]*\))*\)/g,
    /^ {0,3}\[[^\]\n]+\]:[^\n]*/gm,
    /<\/?[A-Za-z][^<>]*>/g
];

const maskMarkdown = (text) =>
    skipped.reduce((masked, pattern) =>
        masked.replace(pattern, (found) => found.replace(/[^\r\n]/g, " ")), text);

module.exports = { maskMarkdown };
