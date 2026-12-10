// The comments that silence named words:
//
//   <!--decoder ignore: support -- it is the name of the team-->
//   ...
//   <!--decoder resume: support-->
//
// The shape is the same as in Alex Linter (Continued).
const { maskCode } = require("./markdown");

const parseSuppressions = (source, tool) => {
    // Used only to tell whether a comment is shown as code
    const code = maskCode(source);
    const directive = new RegExp(`^<!--\\s*${tool}\\s+(ignore|resume|disable|enable)\\b(:?)([\\s\\S]*?)-->$`);
    const ignores = [];
    const resumes = [];
    const problems = [];

    for (const match of source.matchAll(/<!--[\s\S]*?-->/g)) {
        const start = match.index;
        const end = start + match[0].length;
        const found = directive.exec(match[0]);
        if (!found || code.slice(start, start + 4) !== "<!--") {
            continue;
        }

        const [, keyword, colon, rest] = found;
        // The reason follows --, which cannot be mistaken for part of a name
        const [list, ...why] = rest.split(/\s--(?=\s|$)/);
        const names = list.toLowerCase().split(/[\s,]+/).filter(Boolean);
        if (!colon || (keyword !== "ignore" && keyword !== "resume")) {
            problems.push({ start, end, message: `This comment does nothing. Use <!--${tool} ignore: name--> and <!--${tool} resume: name-->, with the reason after -- in the first.` });
        } else if (names.length === 0) {
            problems.push({ start, end, message: `This "${keyword}:" comment does nothing. Say what it covers.` });
        } else if (keyword === "ignore") {
            ignores.push({ start, end, names, reasoned: why.join("").trim() !== "" });
        } else {
            resumes.push({ start, end, names, used: false });
        }
    }

    const silenced = [];
    for (const ignore of ignores) {
        const unclosed = [];
        for (const name of ignore.names) {
            const resume = resumes.find((r) => r.start >= ignore.end && r.names.includes(name));
            if (!resume) {
                unclosed.push(name);
                continue;
            }
            resume.used = true;
            if (ignore.reasoned) {
                silenced.push({ name, start: ignore.end, end: resume.start });
            }
        }
        const { start, end } = ignore;
        if (!ignore.reasoned) {
            problems.push({ start, end, message: "This \"ignore:\" comment does nothing. Say why, after -- and before the end of the comment." });
        } else if (unclosed.length) {
            problems.push({ start, end, message: `This "ignore:" comment does nothing for "${unclosed.join(" ")}". Add <!--${tool} resume: ${unclosed.join(" ")}--> where checking should start again.` });
        }
    }
    for (const { start, end, used } of resumes) {
        if (!used) {
            problems.push({ start, end, message: "This \"resume:\" comment has no \"ignore:\" before it." });
        }
    }

    return { silenced, problems: problems.sort((a, b) => a.start - b.start) };
};

module.exports = { parseSuppressions };
