// Blanks out the parts of Markdown that are not the author's own prose.
// Every other character keeps its position, so ranges still line up.
const blank = (text) => text.replace(/[^\r\n]/g, " ");

// Front matter at the top of a file is settings, apart from the title and lede.
const maskFrontMatter = (text) => text.replace(
    /^---\r?\n[\s\S]*?\r?\n(?:---|\.\.\.)[ \t]*(?=\r?\n|$)/,
    (found) => found.split("\n").map((line) => {
        const [key] = line.match(/^(?:title|lede):/) || [""];
        return key ? blank(key) + line.slice(key.length) : blank(line);
    }).join("\n"));

// Fenced code, to the matching fence or the end of the file.
const fenced = /^ {0,3}(`{3,}|~{3,})[^\n]*(?:\n[\s\S]*?(?:^ {0,3}\1[`~]*[ \t]*$|(?![\s\S]))|(?![\s\S]))/gm;

// Lines indented by four spaces or a tab are code when they start a block.
// Inside a list or a footnote the same indent is more prose, so it stays.
const maskIndentedCode = (text) => {
    let startsBlock = true;
    let inList = false;
    return text.split("\n").map((line) => {
        if (!line.trim()) {
            startsBlock = true;
            return line;
        }
        if (/^(?: {4}| {0,3}\t)/.test(line) && startsBlock && !inList) {
            return blank(line);
        }
        const heading = /^ {0,3}#/.test(line);
        if (/^\s*(?:[-*+]|\d+[.)]|\[\^[^\]]+\]:)\s/.test(line)) {
            inList = true;
        } else if (heading || (startsBlock && /^\S/.test(line))) {
            inList = false;
        }
        startsBlock = heading;
        return line;
    }).join("\n");
};

const skipped = [
    // Inline code, which cannot cross a blank line.
    /(?<!`)(`+)(?!`)(?:(?!\n[ \t]*\n)[\s\S])*?(?<!`)\1(?!`)/g,
    // Comments.
    /<!--[\s\S]*?-->/g,
    // Quotes, scripts and styles, with their content.
    /<(q|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    // Link and image targets, reference definitions, autolinks and tags.
    /(?<=\])\((?:[^()\n]|\([^()\n]*\))*\)/g,
    /^ {0,3}\[(?!\^)[^\]\n]+\]:[^\n]*/gm,
    /<\/?[A-Za-z][^<>]*>/g
];

// Code only, for telling whether a comment is shown rather than used.
const maskCode = (text) => maskIndentedCode(text.replace(fenced, blank)).replace(skipped[0], blank);

const maskMarkdown = (text) => skipped.reduce(
    (masked, pattern) => masked.replace(pattern, blank),
    maskFrontMatter(maskIndentedCode(text.replace(fenced, blank))));

module.exports = { maskMarkdown, maskCode };
