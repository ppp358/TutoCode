const htmlEditor = document.getElementById("editor-html");
const cssEditor = document.getElementById("editor-css");
const javascriptEditor = document.getElementById("editor-javascript");
const otherEditor = document.getElementById("editor-other");
const otherLanguageSelect = document.getElementById("other-language-select");
const otherLanguageNotice = document.getElementById("other-language-notice");
const otherLineNumbers = document.getElementById("lines-other");
const preview = document.getElementById("codePreview");
const runButton = document.getElementById("runCode");
const autoRunButton = document.getElementById("autoRunCode");
const autoRunStatus = document.getElementById("autoRunStatus");
const playgroundLayout = document.querySelector(".playground-layout");
const playgroundSplitter = document.getElementById("playgroundSplitter");
const resetButton = document.getElementById("resetCode");
const newProjectButton = document.getElementById("newProject");
const saveButton = document.getElementById("saveCode");
const shareButton = document.getElementById("shareCode");
const downloadButton = document.getElementById("downloadCode");
const downloadProjectFilesButton = document.getElementById("downloadProjectFiles");
const saveStatus = document.getElementById("saveStatus");
const playgroundHelpRow = document.getElementById("playgroundHelpRow");
const helpToggleButton = document.getElementById("togglePlaygroundHelp");
const sharePanel = document.getElementById("sharePanel");
const shareLink = document.getElementById("shareLink");
const copyShareLinkButton = document.getElementById("copyShareLink");
const closeSharePanelButton = document.getElementById("closeSharePanel");
const panelToggleButtons = Array.from(document.querySelectorAll("[data-panel-toggle]"));
const panelElements = {
    html: document.getElementById("panel-html"),
    css: document.getElementById("panel-css"),
    javascript: document.getElementById("panel-javascript"),
    other: document.getElementById("panel-other"),
    console: document.getElementById("panel-console"),
    output: document.getElementById("panel-output")
};
const previewStage = document.getElementById("previewStage");
const unsupportedPreview = document.getElementById("unsupportedPreview");
const unsupportedPreviewTitle = document.getElementById("unsupported-preview-title");
const unsupportedPreviewDescription = document.getElementById("unsupported-preview-description");
const outputDescription = document.getElementById("outputDescription");
const previewControls = document.querySelector(".preview-controls");
const previewDeviceButtons = Array.from(document.querySelectorAll("[data-preview-device]"));
const refreshPreviewButton = document.getElementById("refreshPreview");
const fullscreenPreviewButton = document.getElementById("fullscreenPreview");
const outputCard = document.querySelector(".playground-output-card");
const clearConsoleButton = document.getElementById("clearConsole");
const consoleOutput = document.getElementById("consoleOutput");
const consoleEmpty = document.getElementById("consoleEmpty");

const starterMarkup = `<h1 id="greeting">Hello, world!</h1>
<p>Change the text or style, then run your code.</p>
<button id="hello-button" type="button">Click me</button>`;
const starterCode = {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Playground</title>
</head>
<body>
${starterMarkup}
</body>
</html>`,
    css: `body {
    padding: 2rem;
    color: #1d2b23;
    background: #ffffff;
    font-family: system-ui, sans-serif;
}

h1 {
    color: #557634;
}

button {
    padding: 0.6rem 1rem;
    border: 0;
    border-radius: 0.4rem;
    background: #b5df75;
    cursor: pointer;
}`,
    javascript: `const button = document.querySelector("#hello-button");

button.addEventListener("click", () => {
    console.log("The button works!");
});

console.log("Your playground is ready.");`
};
const otherLanguageStarters = {
    python: `scores = [82, 91, 77]
average = sum(scores) / len(scores)

print(f"Average score: {average:.1f}")`,
    sql: `SELECT title, author, rating
FROM books
WHERE rating >= 4
ORDER BY rating DESC;`,
    git: `git status
git add index.html
git commit -m "Add page structure"
git log --oneline`,
    react: `function Greeting({ name }) {
    return <h1>Hello, {name}!</h1>;
}

export default function App() {
    return <Greeting name="Ada" />;
}`,
    typescript: `type Product = {
    name: string;
    price: number;
};

function formatPrice(product: Product): string {
    return \`\${product.name}: $\${product.price.toFixed(2)}\`;
}`,
    nodejs: `const { createServer } = require("node:http");

const server = createServer((request, response) => {
    response.writeHead(200, { "content-type": "text/plain" });
    response.end("Server is ready");
});

server.listen(3000);`
};
const supportedOtherLanguages = Object.keys(otherLanguageStarters);
const draftStorageKey = "codeflow-playground-draft";

const editorConfigs = {
html: {
    input: htmlEditor,
    highlight: document.getElementById("highlight-html"),
    lineNumbers: document.getElementById("lines-html"),
    menu: document.getElementById("completion-html"),
    status: document.getElementById("diagnostic-html"),
    activeSuggestion: 0,
    suggestions: [],
    replacementStart: 0,
    suppressNextCompletion: false
},
css: {
    input: cssEditor,
    highlight: document.getElementById("highlight-css"),
    lineNumbers: document.getElementById("lines-css"),
    menu: document.getElementById("completion-css"),
    status: document.getElementById("diagnostic-css"),
    activeSuggestion: 0,
    suggestions: [],
    replacementStart: 0,
    suppressNextCompletion: false
},
javascript: {
    input: javascriptEditor,
    highlight: document.getElementById("highlight-javascript"),
    lineNumbers: document.getElementById("lines-javascript"),
    menu: document.getElementById("completion-javascript"),
    status: document.getElementById("diagnostic-javascript"),
    activeSuggestion: 0,
    suggestions: [],
    replacementStart: 0,
    suppressNextCompletion: false
}
};

const htmlElements = [
"a", "article", "aside", "button", "datalist", "details", "dialog", "div", "footer",
"form", "h1", "h2", "h3", "header", "img", "input", "label", "li", "main", "nav",
"ol", "option", "p", "section", "select", "span", "strong", "table", "tbody", "td",
"textarea", "th", "thead", "tr", "ul"
];
const htmlAttributes = [
"alt", "aria-label", "autofocus", "checked", "class", "defer", "disabled",
"download", "for", "hidden", "href", "id", "lang", "multiple", "name",
"placeholder", "readonly", "required", "role", "selected", "src", "target",
"title", "type", "value"
];
const cssProperties = [
"align-items", "animation", "background", "background-color", "background-image",
"border", "border-color", "border-radius", "border-width", "box-shadow", "box-sizing",
"color", "cursor", "display", "flex", "flex-direction", "flex-wrap", "font-family",
"font-size", "font-weight", "gap", "grid", "grid-template-columns", "grid-template-rows",
"height", "justify-content", "line-height", "margin", "max-height", "max-width",
"min-height", "min-width", "object-fit", "opacity", "overflow", "padding", "position",
"text-align", "text-decoration", "transform", "transition", "width", "z-index"
];
const cssSelectors = ["body", "button", "div", "h1", "h2", "img", "p", ".class", "#id", ":hover"];
const cssValues = {
display: ["block", "flex", "grid", "inline-block", "none"],
position: ["absolute", "fixed", "relative", "sticky"],
"flex-direction": ["column", "row"],
"align-items": ["center", "flex-start", "flex-end", "stretch"],
"justify-content": ["center", "space-between", "flex-start", "flex-end"],
"text-align": ["center", "left", "right"],
"font-weight": ["400", "500", "600", "700", "bold"],
color: ["black", "blue", "green", "red", "white"],
"background-color": ["black", "blue", "green", "red", "white"],
background: ["black", "blue", "green", "red", "white", "transparent"],
default: ["auto", "inherit", "initial", "none", "unset"]
};
const javascriptKeywords = [
"addEventListener", "alert", "Array", "async", "await", "console", "const",
"document", "else", "false", "for", "function", "getElementById", "if", "let",
"log", "Math", "new", "null", "querySelector", "querySelectorAll", "return",
"setTimeout", "true", "undefined", "var", "while"
];
const javascriptMembers = {
Array: ["from", "isArray", "of"],
console: ["error", "info", "log", "warn"],
document: ["getElementById", "querySelector", "querySelectorAll"],
Math: ["ceil", "floor", "max", "min", "random", "round"]
};
const voidHtmlElements = new Set([
"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
"param", "source", "track", "wbr"
]);
const optionalEndTags = new Set(["dd", "dt", "li", "option", "p", "rp", "rt", "td", "th"]);

function escapeMarkup(text) {
return text.replace(/[&<>"']/g, function (character) {
    return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    }[character];
});
}

function getLineRange(source, offset) {
const safeOffset = Math.max(0, Math.min(offset, source.length));
const start = source.lastIndexOf("\n", Math.max(0, safeOffset - 1)) + 1;
let end = source.indexOf("\n", safeOffset);
if (end === -1) {
    end = source.length;
}
if (end === start && end < source.length) {
    end += 1;
}
return { start: start, end: end, message: "" };
}

function scanDelimiters(source, language) {
const diagnostics = [];
const stack = [];
const closingPairs = { ")": "(", "]": "[", "}": "{" };
const regexPrefixWords = new Set([
    "await", "case", "delete", "do", "else", "in", "instanceof", "new", "of",
    "return", "throw", "typeof", "void", "yield"
]);
let quote = "";
let quoteStart = -1;
let blockCommentStart = -1;

for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    const next = source[index + 1];

    if (blockCommentStart !== -1) {
        if (character === "*" && next === "/") {
            blockCommentStart = -1;
            index += 1;
        }
        continue;
    }

    if (quote) {
        if (character === "\\") {
            index += 1;
        } else if (character === quote) {
            quote = "";
        }
        continue;
    }

    if (character === "/" && next === "*") {
        blockCommentStart = index;
        index += 1;
        continue;
    }
    if (language === "javascript" && character === "/" && next === "/") {
        const lineEnd = source.indexOf("\n", index + 2);
        index = lineEnd === -1 ? source.length : lineEnd;
        continue;
    }
    if (language === "javascript" && character === "/") {
        const previous = source.slice(0, index).trimEnd();
        const previousCharacter = previous[previous.length - 1];
        const previousWord = previous.match(/[A-Za-z_$][\w$]*$/);
        const startsRegex = !previous ||
            /[=(:,!&|?{};]/.test(previousCharacter) ||
            (previousWord && regexPrefixWords.has(previousWord[0]));

        if (startsRegex) {
            let inCharacterClass = false;
            let cursor = index + 1;
            for (; cursor < source.length; cursor += 1) {
                if (source[cursor] === "\\") {
                    cursor += 1;
                } else if (source[cursor] === "[") {
                    inCharacterClass = true;
                } else if (source[cursor] === "]") {
                    inCharacterClass = false;
                } else if (source[cursor] === "/" && !inCharacterClass) {
                    break;
                }
            }
            while (/[a-z]/i.test(source[cursor + 1] || "")) {
                cursor += 1;
            }
            index = cursor;
            continue;
        }
    }
    if (character === "\"" || character === "'" || (language === "javascript" && character === "`")) {
        quote = character;
        quoteStart = index;
        continue;
    }

    if (character === "(" || character === "[" ||
        (character === "{" && (language === "javascript" || language === "css"))) {
        stack.push({ character: character, index: index });
    } else if (closingPairs[character] && (language === "javascript" || language === "css")) {
        const opening = stack[stack.length - 1];
        if (!opening || opening.character !== closingPairs[character]) {
            diagnostics.push({
                start: index,
                end: index + 1,
                message: "Unexpected closing " + character + "."
            });
        } else {
            stack.pop();
        }
    }
}

if (quote) {
    diagnostics.push({
        start: quoteStart,
        end: Math.max(quoteStart + 1, source.length),
        message: "This string is missing its closing quote."
    });
} else if (blockCommentStart !== -1) {
    diagnostics.push({
        start: blockCommentStart,
        end: source.length,
        message: "This comment is missing */."
    });
} else if (stack.length) {
    const opening = stack[stack.length - 1];
    const expected = { "(": ")", "[": "]", "{": "}" }[opening.character];
    diagnostics.push({
        start: opening.index,
        end: opening.index + 1,
        message: "Expected " + expected + " before the end of the code."
    });
}

return diagnostics;
}

function getHtmlDiagnostics(source) {
const diagnostics = [];
const stack = [];
const maskedSource = source
    .replace(/<!--[\s\S]*?-->/g, function (comment) {
        return comment.replace(/[^\n]/g, " ");
    })
    .replace(/(<(?:script|style)\b[^>]*>)([\s\S]*?)(<\/(?:script|style)\s*>)/gi,
        function (whole, open, content, close) {
            return open + content.replace(/[^\n]/g, " ") + close;
        });
const tags = /<\/?[a-z][\w:-]*(?:"[^"]*"|'[^']*'|[^'">])*>/gi;
let match;

while ((match = tags.exec(maskedSource))) {
    const name = match[0].match(/^<\/?([a-z][\w:-]*)/i);
    if (!name) {
        continue;
    }
    const tag = name[1].toLowerCase();
    const isClosing = /^<\//.test(match[0]);
    const isSelfClosing = /\/\s*>$/.test(match[0]);

    if (isClosing) {
        let stackIndex = -1;
        for (let index = stack.length - 1; index >= 0; index -= 1) {
            if (stack[index].tag === tag) {
                stackIndex = index;
                break;
            }
        }

        if (stackIndex === -1 && !optionalEndTags.has(tag)) {
            diagnostics.push({
                start: match.index,
                end: match.index + match[0].length,
                message: "There is no open <" + tag + "> to close."
            });
        } else if (stackIndex !== -1) {
            const unclosed = stack.slice(stackIndex + 1).filter(function (item) {
                return !optionalEndTags.has(item.tag);
            });
            if (unclosed.length) {
                diagnostics.push({
                    start: match.index,
                    end: match.index + match[0].length,
                    message: "Close <" + unclosed[unclosed.length - 1].tag + "> before </" + tag + ">."
                });
            }
            stack.splice(stackIndex);
        }
    } else if (!isSelfClosing && !voidHtmlElements.has(tag)) {
        const last = stack[stack.length - 1];
        if (optionalEndTags.has(tag) && last && last.tag === tag) {
            stack.pop();
        }
        stack.push({ tag: tag, start: match.index, end: match.index + match[0].length });
    }
}

const incompleteTagStart = maskedSource.lastIndexOf("<");
if (incompleteTagStart > maskedSource.lastIndexOf(">") &&
    !maskedSource.slice(incompleteTagStart).startsWith("<!--")) {
    diagnostics.push({
        start: incompleteTagStart,
        end: source.length,
        message: "This HTML tag is missing >."
    });
}

stack.forEach(function (item) {
    if (!optionalEndTags.has(item.tag)) {
        diagnostics.push({
            start: item.start,
            end: item.end,
            message: "Add a closing </" + item.tag + "> tag."
        });
    }
});

return diagnostics;
}

function getCssDiagnostics(source) {
const diagnostics = scanDelimiters(source, "css");
const maskedSource = source.replace(/\/\*[\s\S]*?\*\//g, function (comment) {
    return comment.replace(/[^\n]/g, " ");
});
const blocks = /\{([^{}]*)\}/g;
let block;

while ((block = blocks.exec(maskedSource))) {
    const declarations = /(^|;)([^;]+)/g;
    let declaration;
    while ((declaration = declarations.exec(block[1]))) {
        const text = declaration[2].trim();
        if (!text || text.startsWith("@")) {
            continue;
        }
        const startInDeclaration = declaration[0].lastIndexOf(declaration[2]) +
            declaration[2].search(/\S/);
        const start = block.index + 1 + declaration.index + startInDeclaration;
        const colon = text.indexOf(":");
        if (colon === -1) {
            diagnostics.push({
                start: start,
                end: start + text.length,
                message: "Add a colon between the CSS property and its value."
            });
        } else {
            const property = text.slice(0, colon).trim();
            const value = text.slice(colon + 1).trim();
            if (!value) {
                diagnostics.push({
                    start: start + colon,
                    end: start + colon + 1,
                    message: "Add a value after the colon."
                });
            } else {
                const suggestion = getNearbyCssProperty(property);
                if (!suggestion) {
                    continue;
                }
                diagnostics.push({
                    start: start,
                    end: start + property.length,
                    message: "Unknown CSS property. Did you mean " + suggestion + "?"
                });
            }
        }
    }
}

return diagnostics;
}

function getNearbyCssProperty(property) {
const name = property.toLowerCase();
if (!name || name.startsWith("--") || cssProperties.includes(name)) {
    return "";
}

let closest = "";
let closestDistance = Infinity;
cssProperties.forEach(function (candidate) {
    const row = Array.from({ length: candidate.length + 1 }, function (_, index) {
        return index;
    });
    for (let index = 1; index <= name.length; index += 1) {
        let previous = row[0];
        row[0] = index;
        for (let candidateIndex = 1; candidateIndex <= candidate.length; candidateIndex += 1) {
            const current = row[candidateIndex];
            row[candidateIndex] = Math.min(
                row[candidateIndex] + 1,
                row[candidateIndex - 1] + 1,
                previous + (name[index - 1] === candidate[candidateIndex - 1] ? 0 : 1)
            );
            previous = current;
        }
    }

    const distance = row[candidate.length];
    if (distance < closestDistance) {
        closest = candidate;
        closestDistance = distance;
    }
});

return closestDistance === 1 || (name.length >= 6 && closestDistance === 2) ? closest : "";
}

function getJavascriptDiagnostics(source) {
const diagnostics = scanDelimiters(source, "javascript");
if (diagnostics.length) {
    return diagnostics;
}

try {
    new Function(source);
} catch (error) {
    const duplicateName = error.message.match(/Identifier ['"]([^'"]+)['"] has already been declared/);
    if (!error.message.includes("Unexpected token") && !duplicateName && diagnostics.length) {
        return diagnostics;
    }

    const token = error.message.match(/Unexpected token\s+['"]([^'"]+)['"]/);
    let start = -1;
    if (token) {
        const invalidExpression = /(?:=|=>|,|\+|-|\*|\/|%|\(|\[)\s*([;)}\]])/g;
        let invalidMatch;
        while ((invalidMatch = invalidExpression.exec(source))) {
            if (invalidMatch[1] === token[1]) {
                start = invalidMatch.index + invalidMatch[0].lastIndexOf(token[1]);
            }
        }
        if (start === -1) {
            start = source.lastIndexOf(token[1]);
        }
    } else if (duplicateName) {
        const escapedName = duplicateName[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const declaration = new RegExp("\\b(?:const|let|var|function|class)\\s+" +
            escapedName + "\\b", "g");
        let occurrence;
        let declarationCount = 0;
        while ((occurrence = declaration.exec(source))) {
            declarationCount += 1;
            if (declarationCount === 2) {
                start = occurrence.index + occurrence[0].lastIndexOf(duplicateName[1]);
                break;
            }
        }
    }
    const errorTokenLength = token ? token[1].length : duplicateName ? duplicateName[1].length : 0;
    let end = start === -1 ? -1 : start + errorTokenLength;

    if (start === -1) {
        start = Math.max(0, source.trimEnd().length - 1);
        end = Math.min(source.length, start + 1);
    }
    const range = getLineRange(source, start);
    diagnostics.push({
        start: end > start ? start : range.start,
        end: end > start ? end : Math.max(range.end, range.start + 1),
        message: error.message
    });
}

return diagnostics;
}

function getDiagnostics(language, source) {
if (language === "html") {
    return getHtmlDiagnostics(source);
}
if (language === "css") {
    return getCssDiagnostics(source);
}
return getJavascriptDiagnostics(source);
}

function renderHighlights(config, diagnostics) {
const source = config.input.value;
const patterns = [];

if (config === editorConfigs.html) {
    patterns.push(
        { expression: /<!--[\s\S]*?-->/g, className: "comment" },
        { expression: /<\/?[a-z][\w:-]*(?:"[^"]*"|'[^']*'|[^'">])*>/gi, className: "tag" },
        { expression: /&(?:#\d+|#x[\da-f]+|[a-z][\w]+);/gi, className: "string" }
    );
} else if (config === editorConfigs.css) {
    patterns.push(
        { expression: /\/\*[\s\S]*?\*\//g, className: "comment" },
        { expression: /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, className: "string" },
        { expression: /#[\da-f]{3,8}\b/gi, className: "number" },
        { expression: /[.#][A-Za-z_][\w-]*/g, className: "property" },
        { expression: /\b[a-zA-Z_-][\w-]*(?=\s*:)/g, className: "property" },
        { expression: /\b\d+(?:\.\d+)?(?:%|px|rem|em|vh|vw)?\b/g, className: "number" }
    );
} else {
    patterns.push(
        { expression: /\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, className: "comment" },
        { expression: /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g, className: "string" },
        { expression: /\b(?:async|await|break|case|catch|class|const|continue|default|else|export|false|for|from|function|if|import|in|let|new|null|return|throw|true|try|undefined|var|while)\b/g, className: "keyword" },
        { expression: /\b\d+(?:\.\d+)?\b/g, className: "number" },
        { expression: /\b[A-Za-z_$][\w$]*(?=\s*\()/g, className: "function" }
    );
}

const tokens = [];
patterns.forEach(function (pattern) {
    let match;
    while ((match = pattern.expression.exec(source))) {
        tokens.push({
            start: match.index,
            end: match.index + match[0].length,
            className: pattern.className
        });
    }
});
tokens.sort(function (left, right) {
    return left.start - right.start || right.end - left.end;
});

const nonOverlappingTokens = [];
tokens.forEach(function (token) {
    const previous = nonOverlappingTokens[nonOverlappingTokens.length - 1];
    if (!previous || token.start >= previous.end) {
        nonOverlappingTokens.push(token);
    }
});

const orderedDiagnostics = diagnostics.slice().sort(function (left, right) {
    return left.start - right.start;
});
const boundaries = [0, source.length];
nonOverlappingTokens.forEach(function (token) {
    boundaries.push(token.start, token.end);
});
orderedDiagnostics.forEach(function (diagnostic) {
    boundaries.push(
        Math.max(0, Math.min(diagnostic.start, source.length)),
        Math.max(0, Math.min(diagnostic.end, source.length))
    );
});
boundaries.sort(function (left, right) {
    return left - right;
});

let tokenIndex = 0;
let diagnosticIndex = 0;
let markup = "";

for (let index = 0; index < boundaries.length - 1; index += 1) {
    const start = boundaries[index];
    const end = boundaries[index + 1];
    if (start === end) {
        continue;
    }

    while (tokenIndex < nonOverlappingTokens.length &&
        nonOverlappingTokens[tokenIndex].end <= start) {
        tokenIndex += 1;
    }
    while (diagnosticIndex < orderedDiagnostics.length &&
        orderedDiagnostics[diagnosticIndex].end <= start) {
        diagnosticIndex += 1;
    }

    let part = escapeMarkup(source.slice(start, end));
    const token = nonOverlappingTokens[tokenIndex];
    if (token && token.start <= start && token.end >= end) {
        part = "<span class=\"syntax-" + token.className + "\">" + part + "</span>";
    }
    const diagnostic = orderedDiagnostics[diagnosticIndex];
    if (diagnostic && diagnostic.start <= start && diagnostic.end >= end) {
        part = "<span class=\"editor-error-underline\" title=\"" +
            escapeMarkup(diagnostic.message) + "\">" + part + "</span>";
    }
    markup += part;
}

config.highlight.innerHTML = markup || " ";
config.lineNumbers.textContent = Array.from(
    { length: source.split("\n").length },
    function (_, index) { return index + 1; }
).join("\n");
config.highlight.scrollTop = config.input.scrollTop;
config.highlight.scrollLeft = config.input.scrollLeft;
config.lineNumbers.scrollTop = config.input.scrollTop;
}

function updateDiagnostics(language, config) {
const diagnostics = getDiagnostics(language, config.input.value);
renderHighlights(config, diagnostics);
config.input.setAttribute("aria-invalid", String(diagnostics.length > 0));
config.status.classList.toggle("has-errors", diagnostics.length > 0);

if (diagnostics.length) {
    config.status.textContent = diagnostics.length + " syntax issue" +
        (diagnostics.length === 1 ? "" : "s") + " — " + diagnostics[0].message;
    config.status.title = diagnostics.map(function (item) {
        return item.message;
    }).join("\n");
} else {
    config.status.textContent = "No syntax issues.";
    config.status.removeAttribute("title");
}
}

function completionItems(names, detail) {
return names.map(function (name) {
    return { label: name, insertText: name, cursorOffset: name.length, detail: detail };
});
}

function getCompletionContext(language, input) {
const before = input.value.slice(0, input.selectionStart);

if (language === "html") {
    const match = /[\w:-]+$/.exec(before);
    const tagStart = before.lastIndexOf("<");
    if (!match || tagStart < before.lastIndexOf(">")) {
        return null;
    }

    const tagText = before.slice(tagStart + 1);
    const attributeValue = tagText.match(/\b(type|target|rel)=["']([^"']*)$/i);
    if (attributeValue) {
        const valueMatch = /[\w-]*$/.exec(attributeValue[2]);
        const values = {
            rel: ["alternate", "icon", "noopener", "stylesheet"],
            target: ["_blank", "_self"],
            type: ["button", "checkbox", "date", "email", "number", "password", "radio", "submit", "text"]
        };
        const prefix = valueMatch[0];
        return {
            prefix: prefix,
            start: input.selectionStart - prefix.length,
            candidates: completionItems(values[attributeValue[1].toLowerCase()], "Attribute value")
        };
    }
    if (/(?:["'][^"']*)$/.test(tagText)) {
        return null;
    }

    const beforeWord = before.slice(tagStart + 1, match.index);
    const isTagName = /^\s*\/?$/.test(beforeWord);
    const isClosingTag = /^\s*\//.test(tagText);
    const candidates = isTagName ?
        completionItems(htmlElements, "HTML element") :
        completionItems(htmlAttributes, "HTML attribute");

    if (isTagName) {
        candidates.forEach(function (candidate) {
            candidate.insertText = isClosingTag ?
                candidate.label + ">" :
                candidate.label + ">" + (voidHtmlElements.has(candidate.label) ? "" :
                    "</" + candidate.label + ">");
            candidate.cursorOffset = isClosingTag ? candidate.insertText.length : candidate.label.length + 1;
        });
    } else {
        const booleanAttributes = new Set([
            "autofocus", "checked", "defer", "disabled", "download", "hidden",
            "multiple", "readonly", "required", "selected"
        ]);
        candidates.forEach(function (candidate) {
            if (!booleanAttributes.has(candidate.label)) {
                candidate.insertText += "=\"\"";
                candidate.cursorOffset += 2;
            }
        });
    }

    return {
        prefix: match[0],
        start: match.index,
        candidates: candidates
    };
}

if (language === "css") {
    const match = /[A-Za-z_#.-][\w-]*$/.exec(before);
    if (!match) {
        return null;
    }

    const openBrace = before.lastIndexOf("{");
    const closeBrace = before.lastIndexOf("}");
    let candidates;
    if (openBrace <= closeBrace) {
        candidates = completionItems(cssSelectors, "CSS selector");
    } else {
        const declarationStart = Math.max(openBrace, before.lastIndexOf(";")) + 1;
        const declaration = before.slice(declarationStart);
        const colon = declaration.indexOf(":");
        if (colon === -1) {
            candidates = completionItems(cssProperties, "CSS property").map(function (candidate) {
                return Object.assign({}, candidate, {
                    insertText: candidate.label + ": ;",
                    cursorOffset: candidate.label.length + 2
                });
            });
        } else {
            const property = declaration.slice(0, colon).trim().toLowerCase();
            candidates = completionItems(cssValues[property] || cssValues.default, "CSS value");
        }
    }
    return { prefix: match[0], start: match.index, candidates: candidates };
}

const member = /\b(console|document|Math|Array)\.([A-Za-z_$][\w$]*)?$/.exec(before);
if (member) {
    const prefix = member[2] || "";
    const start = input.selectionStart - prefix.length;
    const candidates = completionItems(javascriptMembers[member[1]], member[1] + " method");
    candidates.forEach(function (candidate) {
        const takesString = member[1] === "document" &&
            ["getElementById", "querySelector", "querySelectorAll"].includes(candidate.label);
        candidate.insertText = takesString ? candidate.label + "(\"\")" : candidate.label + "()";
        candidate.cursorOffset = takesString ? candidate.label.length + 2 : candidate.label.length + 1;
    });
    return {
        prefix: prefix,
        start: start,
        candidates: candidates
    };
}

const match = /[A-Za-z_$][\w$]*$/.exec(before);
if (!match) {
    return null;
}
return {
    prefix: match[0],
    start: match.index,
    candidates: completionItems(javascriptKeywords, "JavaScript")
};
}

function hideCompletions(config) {
config.menu.hidden = true;
config.input.setAttribute("aria-expanded", "false");
config.input.removeAttribute("aria-activedescendant");
config.suggestions = [];
}

function positionCompletions(config) {
const input = config.input;
const surface = input.parentElement;
const mirror = document.createElement("div");
const style = window.getComputedStyle(input);
mirror.style.position = "absolute";
mirror.style.top = "0";
mirror.style.left = "0";
mirror.style.visibility = "hidden";
mirror.style.width = input.clientWidth + "px";
mirror.style.boxSizing = "border-box";
mirror.style.padding = style.padding;
mirror.style.font = style.font;
mirror.style.lineHeight = style.lineHeight;
mirror.style.letterSpacing = style.letterSpacing;
mirror.style.whiteSpace = "pre";
mirror.style.tabSize = style.tabSize;
mirror.textContent = input.value.slice(0, input.selectionStart);

const marker = document.createElement("span");
marker.textContent = "\u200b";
mirror.appendChild(marker);
surface.appendChild(mirror);

const markerRect = marker.getBoundingClientRect();
const surfaceRect = surface.getBoundingClientRect();
const menu = config.menu;
const menuRect = menu.getBoundingClientRect();
const lineHeight = parseFloat(style.lineHeight) || 20;
let left = markerRect.left - surfaceRect.left - input.scrollLeft;
let top = markerRect.top - surfaceRect.top - input.scrollTop + lineHeight;

left = Math.max(8, Math.min(left, surface.clientWidth - menuRect.width - 8));
if (top + menuRect.height > surface.clientHeight) {
    top = markerRect.top - surfaceRect.top - input.scrollTop - menuRect.height;
}
top = Math.max(4, Math.min(top, surface.clientHeight - menuRect.height - 4));
menu.style.left = left + "px";
menu.style.top = top + "px";
surface.removeChild(mirror);
}

function showCompletions(language, config) {
const context = getCompletionContext(language, config.input);
if (!context || (!context.prefix && language !== "javascript")) {
    hideCompletions(config);
    return;
}

const suggestions = context.candidates.filter(function (candidate) {
    return candidate.label.toLowerCase().startsWith(context.prefix.toLowerCase());
}).slice(0, 8);

if (!suggestions.length) {
    hideCompletions(config);
    return;
}

config.suggestions = suggestions;
config.replacementStart = context.start;
config.activeSuggestion = 0;
config.menu.innerHTML = "";

suggestions.forEach(function (suggestion, index) {
    const option = document.createElement("button");
    option.className = "completion-option";
    option.id = "completion-" + language + "-option-" + index;
    option.type = "button";
    option.tabIndex = -1;
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(index === 0));

    const name = document.createElement("span");
    name.className = "completion-name";
    name.textContent = suggestion.label;
    const detail = document.createElement("span");
    detail.className = "completion-detail";
    detail.textContent = suggestion.detail;
    option.append(name, detail);
    option.addEventListener("pointerdown", function (event) {
        event.preventDefault();
    });
    option.addEventListener("click", function () {
        acceptCompletion(config, index);
    });
    config.menu.appendChild(option);
});

const help = document.createElement("div");
help.className = "completion-help";
help.textContent = "Click or press Enter/Tab to insert · Esc to close";
config.menu.appendChild(help);
config.menu.hidden = false;
config.input.setAttribute("aria-expanded", "true");
config.input.setAttribute("aria-activedescendant", "completion-" + language + "-option-0");
positionCompletions(config);
}

function updateActiveCompletion(config) {
const options = config.menu.querySelectorAll('[role="option"]');
options.forEach(function (option, index) {
    const selected = index === config.activeSuggestion;
    option.setAttribute("aria-selected", String(selected));
    if (selected) {
        config.input.setAttribute("aria-activedescendant", option.id);
        option.scrollIntoView({ block: "nearest" });
    }
});
}

function acceptCompletion(config, index) {
const suggestion = config.suggestions[index];
if (!suggestion) {
    return;
}

const end = config.input.selectionStart;
config.input.setRangeText(suggestion.insertText, config.replacementStart, end, "end");
const cursor = config.replacementStart + suggestion.cursorOffset;
config.input.setSelectionRange(cursor, cursor);
hideCompletions(config);
config.suppressNextCompletion = true;
config.input.focus();
config.input.dispatchEvent(new Event("input", { bubbles: true }));
}

function updateEditor(language, config) {
updateDiagnostics(language, config);
if (config.suppressNextCompletion) {
    config.suppressNextCompletion = false;
    hideCompletions(config);
} else {
    showCompletions(language, config);
}
}

function setupEditor(language, config) {
config.input.addEventListener("input", function () {
    updateEditor(language, config);
    scheduleDraftSave();
    scheduleAutoRun();
});
config.input.addEventListener("scroll", function () {
    config.highlight.scrollTop = config.input.scrollTop;
    config.highlight.scrollLeft = config.input.scrollLeft;
    config.lineNumbers.scrollTop = config.input.scrollTop;
});
config.input.addEventListener("click", function () {
    showCompletions(language, config);
});
config.input.addEventListener("blur", function () {
    hideCompletions(config);
});
config.input.addEventListener("keyup", function (event) {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        showCompletions(language, config);
    }
});
config.input.addEventListener("keydown", function (event) {
    if (config.menu.hidden || event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        config.activeSuggestion = (config.activeSuggestion + direction + config.suggestions.length) %
            config.suggestions.length;
        updateActiveCompletion(config);
    } else if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        acceptCompletion(config, config.activeSuggestion);
    } else if (event.key === "Escape") {
        event.preventDefault();
        hideCompletions(config);
    }
});
config.menu.addEventListener("pointerdown", function (event) {
    event.preventDefault();
});
updateDiagnostics(language, config);
}

function clearConsole() {
    while (consoleOutput.firstChild) {
        consoleOutput.removeChild(consoleOutput.firstChild);
    }

    consoleEmpty.hidden = false;
}

function addConsoleEntry(level, message) {
    const entry = document.createElement("li");
    entry.className = "console-entry console-entry-" + level;
    entry.textContent = message;
    consoleOutput.appendChild(entry);
    consoleEmpty.hidden = true;
}

function hasRunnableEditorVisible() {
    return ["html", "css", "javascript"].some(function (name) {
        return visiblePanels.has(name);
    });
}

function renderPanelVisibility(savePreference) {
    const visibleEditors = ["html", "css", "javascript", "other"].filter(function (name) {
        return visiblePanels.has(name);
    });
    const consoleIsVisible = visiblePanels.has("console");
    const outputIsVisible = visiblePanels.has("output");
    const runnableEditorIsVisible = hasRunnableEditorVisible();
    const editorOnlyModeIsVisible = visiblePanels.has("other");
    const editorPanelCount = visibleEditors.length + (consoleIsVisible ? 1 : 0);
    const layout = playgroundLayout;
    const editorCard = document.querySelector(".playground-editor-card");

    Object.keys(panelElements).forEach(function (name) {
        panelElements[name].hidden = !visiblePanels.has(name);
    });
    panelToggleButtons.forEach(function (button) {
        const isVisible = visiblePanels.has(button.dataset.panelToggle);
        button.classList.toggle("is-active", isVisible);
        button.setAttribute("aria-pressed", String(isVisible));
        button.disabled = isVisible && visiblePanels.size === 1;
        if (button.disabled) {
            button.title = "Keep at least one panel open.";
        } else {
            button.removeAttribute("title");
        }
    });

    layout.classList.toggle("no-output", !outputIsVisible);
    layout.classList.toggle("only-output", outputIsVisible && editorPanelCount === 0);
    layout.classList.toggle("output-below", outputIsVisible && visibleEditors.length >= 3);
    editorCard.classList.toggle("has-console-span", consoleIsVisible && visibleEditors.length >= 2);
    runButton.disabled = !runnableEditorIsVisible;
    autoRunButton.disabled = !runnableEditorIsVisible;
    refreshPreviewButton.disabled = !runnableEditorIsVisible;
    fullscreenPreviewButton.disabled = !runnableEditorIsVisible;
    previewControls.hidden = !runnableEditorIsVisible;
    previewStage.hidden = !runnableEditorIsVisible;
    unsupportedPreview.hidden = runnableEditorIsVisible;
    outputDescription.textContent = runnableEditorIsVisible ?
        "Preview runs in a sandbox." : editorOnlyModeIsVisible ?
            "This editor-only language has no browser preview." : "Open HTML, CSS, or JavaScript to see a preview.";
    unsupportedPreviewTitle.textContent = editorOnlyModeIsVisible ?
        "This language is not executed here." : "No runnable code panel is open.";
    unsupportedPreviewDescription.textContent = editorOnlyModeIsVisible ?
        "You can edit and save this example in the playground. Use the linked language guide or a local runtime to run it." :
        "Open an HTML, CSS, or JavaScript panel to run code in the browser preview.";
    runButton.title = runnableEditorIsVisible ?
        "Run HTML, CSS, or JavaScript (Ctrl/Cmd+Enter)" : editorOnlyModeIsVisible ?
            "This language mode is editable but not executable here." : "Open a web code panel to enable the runner.";

    if (!runnableEditorIsVisible && autoRunEnabled) {
        autoRunEnabled = false;
        autoRunButton.setAttribute("aria-pressed", "false");
        autoRunStatus.textContent = "Off";
        window.clearTimeout(autoRunTimer);
        autoRunTimer = null;
    }

    const columnCount = visibleEditors.length === 1 && consoleIsVisible ?
        2 : Math.max(1, visibleEditors.length);
    const rowCount = consoleIsVisible && visibleEditors.length >= 2 ? 2 : 1;
    editorCard.style.setProperty("--editor-panel-columns", String(columnCount));
    editorCard.style.setProperty("--editor-panel-rows", String(rowCount));
    renderEditorPanelGrid(visibleEditors, consoleIsVisible);

    Object.keys(editorConfigs).forEach(function (language) {
        if (!visiblePanels.has(language)) {
            hideCompletions(editorConfigs[language]);
        }
    });

    if (savePreference) {
        try {
            localStorage.setItem("codeflow-playground-panels", JSON.stringify(Array.from(visiblePanels)));
        } catch (error) {
            console.warn("Unable to save the visible playground panels.", error);
            saveStatus.textContent = "Could not save your panel layout.";
        }
    }
}

function setPanelOpen(panelName, isOpen, savePreference) {
    if (isOpen) {
        visiblePanels.add(panelName);
        if (["html", "css", "javascript", "other"].includes(panelName)) {
            lastEditorPanel = panelName;
        }
    } else {
        if (!visiblePanels.has(panelName) || visiblePanels.size === 1) {
            return;
        }
        visiblePanels.delete(panelName);
        if (panelName === lastEditorPanel) {
            const remainingEditor = ["html", "css", "javascript", "other"].find(function (name) {
                return visiblePanels.has(name);
            });
            if (remainingEditor) {
                lastEditorPanel = remainingEditor;
            }
        }
    }

    renderPanelVisibility(savePreference);
}

function togglePanel(panelName) {
    setPanelOpen(panelName, !visiblePanels.has(panelName), true);
}

function loadPanelVisibility() {
    try {
        const savedPanels = localStorage.getItem("codeflow-playground-panels");
        if (savedPanels === null) {
            return;
        }

        const parsedPanels = JSON.parse(savedPanels);
        const allowedPanels = Object.keys(panelElements);
        const restoredPanels = Array.isArray(parsedPanels) ?
            parsedPanels.filter(function (name) {
                return allowedPanels.includes(name);
            }) : [];

        if (restoredPanels.length) {
            visiblePanels = new Set(restoredPanels);
        } else {
            console.warn("The saved playground panel layout was invalid.");
        }
    } catch (error) {
        console.warn("Unable to load the saved playground panels.", error);
    }
}

function validateCodeDraft(value) {
    if (!value || typeof value !== "object" ||
        typeof value.html !== "string" ||
        typeof value.css !== "string" ||
        typeof value.javascript !== "string") {
        return null;
    }

    const draft = {
        html: value.html,
        css: value.css,
        javascript: value.javascript,
        otherLanguage: supportedOtherLanguages.includes(value.otherLanguage) ?
            value.otherLanguage : "python",
        otherCodes: {},
        openPanel: ["html", "css", "javascript", "other"].includes(value.openPanel) ?
            value.openPanel : null
    };

    if (value.otherCodes && typeof value.otherCodes === "object" && !Array.isArray(value.otherCodes)) {
        supportedOtherLanguages.forEach(function (language) {
            if (typeof value.otherCodes[language] === "string") {
                draft.otherCodes[language] = value.otherCodes[language];
            }
        });
    }

    if (supportedOtherLanguages.includes(value.otherLanguage) &&
        typeof value.otherCode === "string" &&
        typeof draft.otherCodes[value.otherLanguage] !== "string") {
        draft.otherCodes[value.otherLanguage] = value.otherCode;
    }

    return draft;
}

function loadInitialCode() {
    const sharedMatch = /^#code=([A-Za-z0-9_-]+)$/.exec(window.location.hash);
    if (sharedMatch) {
        try {
            const base64 = sharedMatch[1].replace(/-/g, "+").replace(/_/g, "/");
            const binary = atob(base64);
            const bytes = new Uint8Array(binary.length);
            for (let index = 0; index < binary.length; index += 1) {
                bytes[index] = binary.charCodeAt(index);
            }
            const sharedDraft = validateCodeDraft(JSON.parse(new TextDecoder().decode(bytes)));
            if (sharedDraft) {
                return sharedDraft;
            }
        } catch (error) {
            console.warn("Unable to load code from the shared link.", error);
        }
    }

    try {
        const savedDraft = validateCodeDraft(JSON.parse(localStorage.getItem(draftStorageKey)));
        if (savedDraft) {
            if (savedDraft.html === starterMarkup) {
                savedDraft.html = starterCode.html;
            }
            return savedDraft;
        }
    } catch (error) {
        console.warn("Unable to load the saved playground draft.", error);
    }

    return starterCode;
}

function getCurrentCodeDraft() {
    otherCodeByLanguage[otherLanguageSelect.value] = otherEditor.value;
    return {
        html: htmlEditor.value,
        css: cssEditor.value,
        javascript: javascriptEditor.value,
        otherLanguage: otherLanguageSelect.value,
        otherCodes: Object.assign({}, otherCodeByLanguage),
        openPanel: visiblePanels.has(lastEditorPanel) ? lastEditorPanel : null
    };
}

function saveDraft() {
    window.clearTimeout(draftSaveTimer);
    draftSaveTimer = null;
    try {
        localStorage.setItem(draftStorageKey, JSON.stringify(getCurrentCodeDraft()));
        saveStatus.textContent = "Draft saved in this browser.";
    } catch (error) {
        console.warn("Unable to save the playground draft.", error);
        saveStatus.textContent = "Could not save this draft in the browser.";
    }
}

function scheduleDraftSave() {
    saveStatus.textContent = "Saving draft…";
    window.clearTimeout(draftSaveTimer);
    draftSaveTimer = window.setTimeout(saveDraft, 300);
}

function encodeCodeDraft(draft) {
    const bytes = new TextEncoder().encode(JSON.stringify(draft));
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + 0x8000));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function createDownloadDocument() {
    const safeCss = cssEditor.value.replace(/<\/style/gi, "<\\/style");
    const safeJavascript = javascriptEditor.value.replace(/<\/script/gi, "<\\/script");
    const sourceDocument = new DOMParser().parseFromString(htmlEditor.value, "text/html");
    const headContent = sourceDocument.head.innerHTML + "\n<style>\n" + safeCss + "\n</style>";
    const bodyContent = sourceDocument.body.innerHTML + "\n<script>\n" +
        safeJavascript + "\n<" + "/script>";
    return serializeHtmlDocument(sourceDocument, headContent, bodyContent);
}

function serializeHtmlDocument(sourceDocument, headContent, bodyContent) {
    const attributes = Array.from(sourceDocument.documentElement.attributes).map(function (attribute) {
        return attribute.name + "=\"" + escapeMarkup(attribute.value) + "\"";
    });
    if (!sourceDocument.documentElement.hasAttribute("lang")) {
        attributes.unshift("lang=\"en\"");
    }
    const headAttributes = Array.from(sourceDocument.head.attributes).map(function (attribute) {
        return attribute.name + "=\"" + escapeMarkup(attribute.value) + "\"";
    });
    const bodyAttributes = Array.from(sourceDocument.body.attributes).map(function (attribute) {
        return attribute.name + "=\"" + escapeMarkup(attribute.value) + "\"";
    });

    const metaElements = Array.from(sourceDocument.head.querySelectorAll("meta"));
    const hasCharset = metaElements.some(function (meta) {
        return meta.hasAttribute("charset");
    });
    const hasViewport = metaElements.some(function (meta) {
        return (meta.getAttribute("name") || "").toLowerCase() === "viewport";
    });
    const metadata = (hasCharset ? "" : "<meta charset=\"utf-8\">") +
        (hasViewport ? "" : "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">");

    return "<!doctype html><html " + attributes.join(" ") + "><head" +
        (headAttributes.length ? " " + headAttributes.join(" ") : "") + ">" +
        metadata + headContent + "</head><body" +
        (bodyAttributes.length ? " " + bodyAttributes.join(" ") : "") +
        ">" + bodyContent + "</body></html>";
}

function downloadFile(filename, content, type) {
    const file = new Blob([content], { type: type });
    const fileUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = fileUrl;
    downloadLink.download = filename;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    window.setTimeout(function () {
        URL.revokeObjectURL(fileUrl);
    }, 1000);
}

function createPreviewDocument(runId) {
    const payload = JSON.stringify({
        css: cssEditor.value,
        javascript: javascriptEditor.value,
        runId: runId
    }).replace(/</g, "\\u003c");

    const bridge = `(function () {
    const config = ${payload};

    function send(level, message) {
        window.parent.postMessage({
            channel: "codeflow-playground",
            runId: config.runId,
            level: level,
            message: message
        }, "*");
    }

    function formatValue(value) {
        if (value instanceof Error) {
            return value.stack || value.message;
        }
        if (typeof value === "string") {
            return value;
        }
        try {
            const result = JSON.stringify(value);
            return result === undefined ? String(value) : result;
        } catch (error) {
            return "[Value could not be displayed: " + error.message + "]";
        }
    }

    ["log", "info", "warn", "error"].forEach(function (level) {
        const original = console[level].bind(console);
        console[level] = function () {
            const values = Array.from(arguments);
            original.apply(console, values);
            send(level, values.map(formatValue).join(" "));
        };
    });

    window.addEventListener("error", function (event) {
        send("error", event.message + (event.lineno ? " (line " + event.lineno + ")" : ""));
    });

    window.addEventListener("unhandledrejection", function (event) {
        send("error", "Unhandled promise rejection: " + formatValue(event.reason));
    });

    const style = document.createElement("style");
    style.textContent = config.css;
    document.head.appendChild(style);

    window.addEventListener("DOMContentLoaded", function () {
        const script = document.createElement("script");
        script.textContent = config.javascript;
        document.body.appendChild(script);
    });
})();`;

    const sourceDocument = new DOMParser().parseFromString(htmlEditor.value, "text/html");
    const headContent = "<script>" + bridge + "<\/script>" + sourceDocument.head.innerHTML;
    return serializeHtmlDocument(sourceDocument, headContent, sourceDocument.body.innerHTML);
}

let currentRun = 0;
let autoRunEnabled = false;
let autoRunTimer = null;
let draftSaveTimer = null;
let visiblePanels = new Set(["html", "output"]);
let editorPaneRatio = 55;
let isResizingPlayground = false;
let editorPanelSizes = { columns: {}, rows: {} };
let editorPanelSizesInitialized = false;
let editorPanelLayoutIsMobile = null;
let otherCodeByLanguage = {};
let lastEditorPanel = "html";

const editorPanelLabels = {
    html: "HTML",
    css: "CSS",
    javascript: "JavaScript",
    other: "Other languages",
    console: "Console",
    editors: "Editor panes"
};

function loadEditorPanelSizes() {
    if (editorPanelSizesInitialized) {
        return;
    }

    editorPanelSizesInitialized = true;

    try {
        const savedSizes = localStorage.getItem("codeflow-playground-panel-sizes");
        if (savedSizes === null) {
            return;
        }

        const parsedSizes = JSON.parse(savedSizes);
        ["columns", "rows"].forEach(function (axis) {
            const axisSizes = parsedSizes && parsedSizes[axis];
            if (!axisSizes || typeof axisSizes !== "object" || Array.isArray(axisSizes)) {
                return;
            }

            Object.keys(axisSizes).forEach(function (panelName) {
                const size = Number(axisSizes[panelName]);
                if (Object.prototype.hasOwnProperty.call(editorPanelLabels, panelName) &&
                    Number.isFinite(size) && size > 0) {
                    editorPanelSizes[axis][panelName] = Math.min(1000, Math.max(0.1, size));
                }
            });
        });
    } catch (error) {
        console.warn("Unable to load the saved playground panel sizes.", error);
    }
}

function getEditorPanelSize(axis, panelName) {
    return editorPanelSizes[axis][panelName] || 1;
}

function normalizeEditorPanelSizes(axis, panelNames) {
    if (panelNames.length < 2) {
        return;
    }

    for (let pass = 0; pass < 100; pass += 1) {
        let changed = false;

        for (let index = 0; index < panelNames.length - 1; index += 1) {
            const beforeName = panelNames[index];
            const afterName = panelNames[index + 1];
            const beforeSize = getEditorPanelSize(axis, beforeName);
            const afterSize = getEditorPanelSize(axis, afterName);
            const pairSize = beforeSize + afterSize;
            const minimumSize = pairSize * 0.1;

            if (beforeSize < minimumSize - 0.0000001) {
                editorPanelSizes[axis][beforeName] = minimumSize;
                editorPanelSizes[axis][afterName] = pairSize - minimumSize;
                changed = true;
            } else if (beforeSize > pairSize - minimumSize + 0.0000001) {
                editorPanelSizes[axis][beforeName] = pairSize - minimumSize;
                editorPanelSizes[axis][afterName] = minimumSize;
                changed = true;
            }
        }

        if (!changed) {
            break;
        }
    }
}

function updateEditorPanelSplitterValue(splitter) {
    const axis = splitter.dataset.resizeAxis;
    const beforeName = splitter.dataset.resizeBefore;
    const afterName = splitter.dataset.resizeAfter;
    const beforeSize = getEditorPanelSize(axis, beforeName);
    const pairSize = beforeSize + getEditorPanelSize(axis, afterName);
    const percentage = Math.round((beforeSize / pairSize) * 100);

    splitter.setAttribute("aria-valuenow", String(percentage));
    splitter.setAttribute(
        "aria-valuetext",
        editorPanelLabels[beforeName] + " " + percentage + "%, " +
            editorPanelLabels[afterName] + " " + (100 - percentage) + "%"
    );
}

function updateEditorPanelSplitterValues(editorCard) {
    Array.from(editorCard.querySelectorAll(".playground-editor-splitter")).forEach(
        updateEditorPanelSplitterValue
    );
}

function saveEditorPanelSizes() {
    try {
        localStorage.setItem("codeflow-playground-panel-sizes", JSON.stringify(editorPanelSizes));
    } catch (error) {
        console.warn("Unable to save the playground panel sizes.", error);
        saveStatus.textContent = "Could not save your panel sizes.";
    }
}

function updateEditorPanelTracks(editorCard, columnNames, rowNames) {
    const columnTracks = [];
    columnNames.forEach(function (panelName, index) {
        columnTracks.push("minmax(0, " + getEditorPanelSize("columns", panelName) + "fr)");
        if (index < columnNames.length - 1) {
            columnTracks.push("4px");
        }
    });

    const rowTracks = [];
    rowNames.forEach(function (panelName, index) {
        rowTracks.push("minmax(0, " + getEditorPanelSize("rows", panelName) + "fr)");
        if (index < rowNames.length - 1) {
            rowTracks.push("4px");
        }
    });

    editorCard.style.gridTemplateColumns = columnTracks.join(" ");
    editorCard.style.gridTemplateRows = rowTracks.join(" ");
}

function createEditorPanelSplitter(editorCard, axis, beforeName, afterName, beforePanel, afterPanel,
    columnNames, rowNames) {
    const splitter = document.createElement("div");
    const isColumnResize = axis === "columns";
    const beforeIndex = (isColumnResize ? columnNames : rowNames).indexOf(beforeName);
    const label = "Resize " + editorPanelLabels[beforeName] + " and " + editorPanelLabels[afterName] + " panels";
    const trackPosition = (beforeIndex * 2) + 2;

    splitter.className = "playground-editor-splitter";
    splitter.dataset.resizeAxis = axis;
    splitter.dataset.resizeBefore = beforeName;
    splitter.dataset.resizeAfter = afterName;
    splitter.setAttribute("role", "separator");
    splitter.setAttribute("aria-label", label);
    splitter.setAttribute("aria-orientation", isColumnResize ? "vertical" : "horizontal");
    splitter.setAttribute("aria-valuemin", "10");
    splitter.setAttribute("aria-valuemax", "90");
    updateEditorPanelSplitterValue(splitter);
    splitter.tabIndex = 0;
    splitter.title = "Drag or use the arrow keys to resize";
    splitter.innerHTML = "<span aria-hidden=\"true\">" + (isColumnResize ? "↔" : "↕") + "</span>";

    if (isColumnResize) {
        splitter.style.gridColumn = String(trackPosition);
        splitter.style.gridRow = "1";
        splitter.style.cursor = "col-resize";
    } else {
        splitter.style.gridColumn = "1 / -1";
        splitter.style.gridRow = String(trackPosition);
        splitter.style.cursor = "row-resize";
    }

    let isDragging = false;

    function resizePanel(event) {
        const beforeBounds = beforePanel.getBoundingClientRect();
        const afterBounds = afterPanel.getBoundingClientRect();
        const splitterBounds = splitter.getBoundingClientRect();
        const start = isColumnResize ? beforeBounds.left : beforeBounds.top;
        const end = isColumnResize ? afterBounds.right : afterBounds.bottom;
        const splitterSize = isColumnResize ? splitterBounds.width : splitterBounds.height;
        const availableSize = end - start - splitterSize;

        if (availableSize <= 0) {
            return;
        }

        const pointerPosition = isColumnResize ? event.clientX : event.clientY;
        const nextBeforeSize = ((pointerPosition - start - (splitterSize / 2)) / availableSize) *
            (getEditorPanelSize(axis, beforeName) + getEditorPanelSize(axis, afterName));
        const pairSize = getEditorPanelSize(axis, beforeName) + getEditorPanelSize(axis, afterName);
        const minimumSize = pairSize * 0.1;
        const beforeSize = Math.max(minimumSize, Math.min(pairSize - minimumSize, nextBeforeSize));

        editorPanelSizes[axis][beforeName] = beforeSize;
        editorPanelSizes[axis][afterName] = pairSize - beforeSize;
        normalizeEditorPanelSizes(axis, isColumnResize ? columnNames : rowNames);
        updateEditorPanelTracks(editorCard, columnNames, rowNames);
        updateEditorPanelSplitterValues(editorCard);
    }

    splitter.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 && event.button !== 2) {
            return;
        }

        event.preventDefault();
        isDragging = true;
        splitter.classList.add("is-dragging");
        document.body.classList.add(isColumnResize ? "playground-resizing" : "playground-resizing-rows");
        splitter.setPointerCapture(event.pointerId);
        resizePanel(event);
    });
    splitter.addEventListener("pointermove", function (event) {
        if (isDragging) {
            resizePanel(event);
        }
    });

    function finishResizing() {
        if (!isDragging) {
            return;
        }

        isDragging = false;
        splitter.classList.remove("is-dragging");
        document.body.classList.remove(isColumnResize ? "playground-resizing" : "playground-resizing-rows");
        saveEditorPanelSizes();
    }

    splitter.addEventListener("pointerup", finishResizing);
    splitter.addEventListener("pointercancel", finishResizing);
    splitter.addEventListener("lostpointercapture", finishResizing);
    splitter.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });
    splitter.addEventListener("keydown", function (event) {
        const decreaseKey = isColumnResize ? "ArrowLeft" : "ArrowUp";
        const increaseKey = isColumnResize ? "ArrowRight" : "ArrowDown";
        const pairSize = getEditorPanelSize(axis, beforeName) + getEditorPanelSize(axis, afterName);
        const minimumSize = pairSize * 0.1;
        let nextSize = getEditorPanelSize(axis, beforeName);
        const step = pairSize * (event.shiftKey ? 0.08 : 0.03);

        if (event.key === decreaseKey) {
            nextSize -= step;
        } else if (event.key === increaseKey) {
            nextSize += step;
        } else if (event.key === "Home") {
            nextSize = minimumSize;
        } else if (event.key === "End") {
            nextSize = pairSize - minimumSize;
        } else {
            return;
        }

        event.preventDefault();
        nextSize = Math.max(minimumSize, Math.min(pairSize - minimumSize, nextSize));
        editorPanelSizes[axis][beforeName] = nextSize;
        editorPanelSizes[axis][afterName] = pairSize - nextSize;
        normalizeEditorPanelSizes(axis, isColumnResize ? columnNames : rowNames);
        updateEditorPanelTracks(editorCard, columnNames, rowNames);
        updateEditorPanelSplitterValues(editorCard);
        saveEditorPanelSizes();
    });

    return splitter;
}

function renderEditorPanelGrid(visibleEditors, consoleIsVisible) {
    const editorCard = document.querySelector(".playground-editor-card");
    const mobileLayout = window.matchMedia("(max-width: 600px)").matches;
    const visiblePanelNames = visibleEditors.slice();
    loadEditorPanelSizes();
    if (consoleIsVisible) {
        visiblePanelNames.push("console");
    }

    editorPanelLayoutIsMobile = mobileLayout;

    Array.from(editorCard.querySelectorAll(".playground-editor-splitter")).forEach(function (splitter) {
        splitter.remove();
    });

    let columnNames;
    let rowNames;

    if (mobileLayout) {
        columnNames = ["panels"];
        rowNames = visiblePanelNames;
    } else if (consoleIsVisible && visibleEditors.length >= 2) {
        columnNames = visibleEditors;
        rowNames = ["editors", "console"];
    } else if (consoleIsVisible && visibleEditors.length === 1) {
        columnNames = visiblePanelNames;
        rowNames = ["panels"];
    } else {
        columnNames = visiblePanelNames.length ? visiblePanelNames : ["panels"];
        rowNames = ["panels"];
    }

    normalizeEditorPanelSizes("columns", columnNames);
    normalizeEditorPanelSizes("rows", rowNames);
    updateEditorPanelTracks(editorCard, columnNames, rowNames);

    visiblePanelNames.forEach(function (panelName, index) {
        const panel = panelElements[panelName];
        if (mobileLayout) {
            panel.style.gridColumn = "1";
            panel.style.gridRow = String((index * 2) + 1);
        } else if (consoleIsVisible && visibleEditors.length >= 2 && panelName === "console") {
            panel.style.gridColumn = "1 / -1";
            panel.style.gridRow = "3";
        } else {
            const columnIndex = columnNames.indexOf(panelName);
            panel.style.gridColumn = String((columnIndex * 2) + 1);
            panel.style.gridRow = "1";
        }
    });

    if (mobileLayout) {
        for (let index = 0; index < visiblePanelNames.length - 1; index += 1) {
            const beforeName = visiblePanelNames[index];
            const afterName = visiblePanelNames[index + 1];
            const splitter = createEditorPanelSplitter(
                editorCard, "rows", beforeName, afterName,
                panelElements[beforeName], panelElements[afterName], columnNames, rowNames
            );
            editorCard.appendChild(splitter);
        }
    } else {
        for (let index = 0; index < columnNames.length - 1; index += 1) {
            const beforeName = columnNames[index];
            const afterName = columnNames[index + 1];
            const splitter = createEditorPanelSplitter(
                editorCard, "columns", beforeName, afterName,
                panelElements[beforeName], panelElements[afterName], columnNames, rowNames
            );
            editorCard.appendChild(splitter);
        }

        if (consoleIsVisible && visibleEditors.length >= 2) {
            const splitter = createEditorPanelSplitter(
                editorCard, "rows", "editors", "console",
                panelElements[visibleEditors[0]], panelElements.console, columnNames, rowNames
            );
            editorCard.appendChild(splitter);
        }
    }
}

function updateEditorPaneRatio(ratio, savePreference) {
    editorPaneRatio = Math.max(30, Math.min(70, Math.round(ratio)));
    playgroundLayout.style.setProperty("--playground-editor-ratio", editorPaneRatio + "fr");
    playgroundLayout.style.setProperty("--playground-output-ratio", (100 - editorPaneRatio) + "fr");
    playgroundSplitter.setAttribute("aria-valuenow", String(editorPaneRatio));
    playgroundSplitter.setAttribute(
        "aria-valuetext",
        editorPaneRatio + "% editor, " + (100 - editorPaneRatio) + "% output"
    );

    if (savePreference) {
        try {
            localStorage.setItem("codeflow-playground-editor-ratio", String(editorPaneRatio));
        } catch (error) {
            console.warn("Unable to save the playground panel sizes.", error);
        }
    }
}

function resizeEditorPane(clientX) {
    const layoutBounds = playgroundLayout.getBoundingClientRect();
    const splitterWidth = playgroundSplitter.getBoundingClientRect().width;
    const columnGap = parseFloat(window.getComputedStyle(playgroundLayout).columnGap) || 0;
    const availableWidth = layoutBounds.width - splitterWidth - (columnGap * 2);

    if (availableWidth <= 0) {
        return;
    }

    const editorWidth = clientX - layoutBounds.left - columnGap - (splitterWidth / 2);
    updateEditorPaneRatio((editorWidth / availableWidth) * 100, false);
}

function initializePlaygroundSplitter() {
    try {
        const savedRatio = localStorage.getItem("codeflow-playground-editor-ratio");

        if (savedRatio !== null && Number.isFinite(Number(savedRatio))) {
            editorPaneRatio = Number(savedRatio);
        }
    } catch (error) {
        console.warn("Unable to load the saved playground panel sizes.", error);
    }

    updateEditorPaneRatio(editorPaneRatio, false);

    playgroundSplitter.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 && event.button !== 2) {
            return;
        }

        event.preventDefault();
        isResizingPlayground = true;
        playgroundSplitter.classList.add("is-dragging");
        document.body.classList.add("playground-resizing");
        playgroundSplitter.setPointerCapture(event.pointerId);
        resizeEditorPane(event.clientX);
    });

    playgroundSplitter.addEventListener("pointermove", function (event) {
        if (isResizingPlayground) {
            resizeEditorPane(event.clientX);
        }
    });

    function finishResizing() {
        if (!isResizingPlayground) {
            return;
        }

        isResizingPlayground = false;
        playgroundSplitter.classList.remove("is-dragging");
        document.body.classList.remove("playground-resizing");
        updateEditorPaneRatio(editorPaneRatio, true);
    }

    playgroundSplitter.addEventListener("pointerup", finishResizing);
    playgroundSplitter.addEventListener("pointercancel", finishResizing);
    playgroundSplitter.addEventListener("lostpointercapture", finishResizing);
    playgroundSplitter.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });
    playgroundSplitter.addEventListener("keydown", function (event) {
        let nextRatio = editorPaneRatio;
        const step = event.shiftKey ? 8 : 3;

        if (event.key === "ArrowLeft") {
            nextRatio -= step;
        } else if (event.key === "ArrowRight") {
            nextRatio += step;
        } else if (event.key === "Home") {
            nextRatio = 30;
        } else if (event.key === "End") {
            nextRatio = 70;
        } else {
            return;
        }

        event.preventDefault();
        updateEditorPaneRatio(nextRatio, true);
    });

    window.addEventListener("resize", function () {
        const isMobileLayout = window.matchMedia("(max-width: 600px)").matches;
        if (isMobileLayout !== editorPanelLayoutIsMobile) {
            renderPanelVisibility(false);
        }
    });
}

function scheduleAutoRun() {
    if (!autoRunEnabled) {
        return;
    }

    window.clearTimeout(autoRunTimer);
    autoRunTimer = window.setTimeout(function () {
        autoRunTimer = null;
        runCode(true);
    }, 500);
}

function runCode(preserveCompletions) {
    window.clearTimeout(autoRunTimer);
    autoRunTimer = null;
    if (!hasRunnableEditorVisible()) {
        return;
    }

    Object.keys(editorConfigs).forEach(function (language) {
        updateDiagnostics(language, editorConfigs[language]);
        if (!preserveCompletions) {
            hideCompletions(editorConfigs[language]);
        }
    });
    clearConsole();
    currentRun += 1;
    preview.srcdoc = createPreviewDocument(currentRun);
}

const initialCode = loadInitialCode();
htmlEditor.value = initialCode.html;
cssEditor.value = initialCode.css;
javascriptEditor.value = initialCode.javascript;
otherLanguageSelect.value = initialCode.otherLanguage || "python";
otherCodeByLanguage = Object.assign({}, initialCode.otherCodes || {});
if (!Object.prototype.hasOwnProperty.call(otherCodeByLanguage, otherLanguageSelect.value)) {
    otherCodeByLanguage[otherLanguageSelect.value] = otherLanguageStarters[otherLanguageSelect.value];
}
otherEditor.value = otherCodeByLanguage[otherLanguageSelect.value];
updateOtherLineNumbers();
updateOtherLanguageEditor();
lastEditorPanel = initialCode.openPanel || "html";
saveStatus.textContent = window.location.hash.indexOf("#code=") === 0 ?
    "Shared code loaded." : "Draft autosaves in this browser.";

Object.keys(editorConfigs).forEach(function (language) {
    setupEditor(language, editorConfigs[language]);
});

loadPanelVisibility();
if (initialCode.openPanel) {
    visiblePanels = new Set([initialCode.openPanel, "output"]);
}
renderPanelVisibility(false);
panelToggleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        togglePanel(button.dataset.panelToggle);
    });
});

function updateOtherLineNumbers() {
    otherLineNumbers.textContent = Array.from(
        { length: otherEditor.value.split("\n").length },
        function (_, index) { return index + 1; }
    ).join("\n");
    otherLineNumbers.scrollTop = otherEditor.scrollTop;
}

function updateOtherLanguageEditor() {
    const language = otherLanguageSelect.value;
    if (!Object.prototype.hasOwnProperty.call(otherCodeByLanguage, language)) {
        otherCodeByLanguage[language] = otherLanguageStarters[language];
    }
    otherEditor.value = otherCodeByLanguage[language];
    otherLanguageNotice.textContent = otherLanguageSelect.options[otherLanguageSelect.selectedIndex].textContent +
        " is editable here, but the built-in runner only executes HTML, CSS, and JavaScript.";
    updateOtherLineNumbers();
}

otherLanguageSelect.addEventListener("change", function () {
    updateOtherLanguageEditor();
    if (visiblePanels.has("other")) {
        lastEditorPanel = "other";
    }
    scheduleDraftSave();
});

otherEditor.addEventListener("input", function () {
    otherCodeByLanguage[otherLanguageSelect.value] = otherEditor.value;
    updateOtherLineNumbers();
    scheduleDraftSave();
});

otherEditor.addEventListener("scroll", function () {
    otherLineNumbers.scrollTop = otherEditor.scrollTop;
});

window.addEventListener("message", function (event) {
    const data = event.data;
    if (event.source !== preview.contentWindow || !data ||
        data.channel !== "codeflow-playground" || data.runId !== currentRun ||
        !["log", "info", "warn", "error"].includes(data.level)) {
        return;
    }

    addConsoleEntry(data.level, String(data.message));
});

runButton.addEventListener("click", function () {
    runCode();
});

newProjectButton.addEventListener("click", function () {
    if (!window.confirm("Start a blank project? Your current code will be replaced.")) {
        return;
    }

    htmlEditor.value = "";
    cssEditor.value = "";
    javascriptEditor.value = "";
    otherCodeByLanguage = {};
    otherLanguageSelect.value = "python";
    updateOtherLanguageEditor();
    lastEditorPanel = "html";
    Object.keys(editorConfigs).forEach(function (language) {
        updateDiagnostics(language, editorConfigs[language]);
    });
    setPanelOpen("html", true, true);
    saveDraft();
    runCode();
});

previewDeviceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        previewStage.dataset.device = button.dataset.previewDevice;
        previewDeviceButtons.forEach(function (deviceButton) {
            const selected = deviceButton === button;
            deviceButton.classList.toggle("is-active", selected);
            deviceButton.setAttribute("aria-pressed", String(selected));
        });
    });
});

refreshPreviewButton.addEventListener("click", function () {
    runCode();
});

fullscreenPreviewButton.addEventListener("click", async function () {
    try {
        if (document.fullscreenElement === outputCard) {
            await document.exitFullscreen();
        } else {
            await outputCard.requestFullscreen();
        }
    } catch (error) {
        console.warn("Unable to change the preview fullscreen state.", error);
        saveStatus.textContent = "Fullscreen is not available in this browser.";
    }
});

document.addEventListener("fullscreenchange", function () {
    const isFullscreen = document.fullscreenElement === outputCard;
    fullscreenPreviewButton.setAttribute(
        "aria-label",
        isFullscreen ? "Exit fullscreen preview" : "Fullscreen preview"
    );
    fullscreenPreviewButton.title = isFullscreen ? "Exit fullscreen preview" : "Fullscreen preview";
});

autoRunButton.addEventListener("click", function () {
    autoRunEnabled = !autoRunEnabled;
    autoRunButton.setAttribute("aria-pressed", String(autoRunEnabled));
    autoRunStatus.textContent = autoRunEnabled ? "On" : "Off";

    if (autoRunEnabled) {
        runCode();
    } else {
        window.clearTimeout(autoRunTimer);
        autoRunTimer = null;
    }
});

const helpDismissTimer = window.setTimeout(function () {
    playgroundHelpRow.classList.add("is-help-dismissed");
    helpToggleButton.hidden = false;
    helpToggleButton.setAttribute("aria-expanded", "false");
    helpToggleButton.textContent = "Show tips";
}, 8000);

helpToggleButton.addEventListener("click", function () {
    window.clearTimeout(helpDismissTimer);
    const isExpanded = helpToggleButton.getAttribute("aria-expanded") === "true";
    playgroundHelpRow.classList.toggle("is-help-dismissed", isExpanded);
    helpToggleButton.setAttribute("aria-expanded", String(!isExpanded));
    helpToggleButton.textContent = isExpanded ? "Show tips" : "Hide tips";
});

saveButton.addEventListener("click", saveDraft);

shareButton.addEventListener("click", function () {
    const url = new URL(window.location.href);
    url.hash = "code=" + encodeCodeDraft(getCurrentCodeDraft());
    shareLink.value = url.href;
    sharePanel.hidden = false;
    saveStatus.textContent = "Share link ready. Anyone with the link can load this code.";
    shareLink.focus();
    shareLink.select();
});

copyShareLinkButton.addEventListener("click", function () {
    const copyUsingFallback = function () {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = shareLink.value;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(temporaryInput);
        return copied ? Promise.resolve() :
            Promise.reject(new Error("Clipboard access is unavailable."));
    };

    const copyPromise = navigator.clipboard && window.isSecureContext ?
        navigator.clipboard.writeText(shareLink.value) : copyUsingFallback();
    copyPromise.then(function () {
        saveStatus.textContent = "Share link copied to the clipboard.";
    }).catch(function (error) {
        console.warn("Unable to copy the playground share link.", error);
        saveStatus.textContent = "Could not copy the link. Select it and copy it manually.";
    });
});

closeSharePanelButton.addEventListener("click", function () {
    sharePanel.hidden = true;
    shareButton.focus();
});

downloadButton.addEventListener("click", function () {
    downloadFile("playground.html", createDownloadDocument(), "text/html;charset=utf-8");
    saveStatus.textContent = "Standalone HTML file downloaded.";
});

downloadProjectFilesButton.addEventListener("click", function () {
    const code = getCurrentCodeDraft();
    downloadFile("index.html", code.html, "text/html;charset=utf-8");
    window.setTimeout(function () {
        downloadFile("style.css", code.css, "text/css;charset=utf-8");
    }, 150);
    window.setTimeout(function () {
        downloadFile("script.js", code.javascript, "text/javascript;charset=utf-8");
    }, 300);
    saveStatus.textContent = "Started downloads for HTML, CSS, and JavaScript.";
});

document.addEventListener("keydown", function (event) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) {
        return;
    }

    const key = event.key.toLowerCase();
    if (key === "s") {
        event.preventDefault();
        saveDraft();
    } else if (key === "enter") {
        event.preventDefault();
        runCode();
    }
});

resetButton.addEventListener("click", function () {
    htmlEditor.value = starterCode.html;
    cssEditor.value = starterCode.css;
    javascriptEditor.value = starterCode.javascript;
    otherCodeByLanguage = {};
    updateOtherLanguageEditor();
    lastEditorPanel = "html";
    saveDraft();
    Object.keys(editorConfigs).forEach(function (language) {
        updateDiagnostics(language, editorConfigs[language]);
    });
    setPanelOpen("html", true, true);
    runCode();
});

clearConsoleButton.addEventListener("click", clearConsole);

initializePlaygroundSplitter();
runCode();