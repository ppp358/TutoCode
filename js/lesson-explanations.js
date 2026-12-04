const lessonExplanations = {
    "what-html-is-for": {
        simple: "HTML gives a page its content and structure. CSS controls the appearance, and JavaScript controls behavior.",
        example: "HTML says “this is a button,” CSS says “make it green,” and JavaScript says “show a message when it is clicked.”",
        practice: "Look at a page and identify one piece for each technology: a heading for HTML, a color for CSS, and a button action for JavaScript."
    },
    "elements-tags-attributes": {
        simple: "A tag names an HTML feature. An element includes the opening tag, content, and closing tag. An attribute adds details to the opening tag.",
        example: "<a href=\"page.html\">Read more</a> contains an element, while href=\"page.html\" tells it where to go.",
        practice: "Create a paragraph, an image, and a link. Read each opening tag and name its attributes."
    },
    "first-html-document": {
        simple: "Every HTML document needs a document type, a language, page information, and visible content.",
        example: "The head stores the title and metadata. The body stores headings and paragraphs that visitors can see.",
        practice: "Change the title and add an h2 inside the body. Reload the page and find both changes."
    },
    "page-metadata": {
        simple: "Metadata describes a document to browsers and search services. It usually does not become visible page content.",
        example: "A title appears in the browser tab, while a description summarizes the page in search results.",
        practice: "Give every page a short, unique title and one accurate description."
    },
    "headings-and-paragraphs": {
        simple: "Headings organize topics. Paragraphs explain those topics in complete groups of text.",
        example: "An h1 is the page title, h2 headings introduce main sections, and h3 headings introduce subsections.",
        practice: "Create a heading outline before writing. Do not skip from h1 directly to h4."
    },
    "text-meaning-character-references": {
        simple: "Semantic text elements say what text means, not only how it looks.",
        example: "Use strong for important text and em for emphasis. Use &lt; to display a less-than symbol as text.",
        practice: "Choose emphasis based on meaning, then change appearance with CSS if needed."
    },
    "ordered-unordered-description-lists": {
        simple: "A list element describes the relationship between items.",
        example: "Use ul for related items, ol for sequence, and dl for terms with descriptions.",
        practice: "Make an ingredients list, a recipe step list, and a glossary."
    },
    "links-and-url-paths": {
        simple: "An anchor links to another resource. href contains the destination.",
        example: "A relative path is based on the current file; https://example.com is an absolute web address.",
        practice: "Create one link to a local page and one link to a page section."
    },
    "useful-link-text-and-safe-destinations": {
        simple: "Link text should make sense outside its surrounding sentence.",
        example: "“Read the HTML guide” is clearer than “click here.”",
        practice: "When opening a new tab, tell the reader and use rel=\"noopener noreferrer\"."
    },
    "navigation-and-landmarks": {
        simple: "Landmarks divide a page into meaningful areas.",
        example: "header, nav, main, aside, and footer identify the purpose of major regions.",
        practice: "Use only one main element and label separate navigation areas when needed."
    },
    "articles-sections-and-side-content": {
        simple: "Article, section, and aside describe how content relates to the page.",
        example: "An article can stand independently; a section organizes part of a topic; aside holds related support.",
        practice: "Give each article or section a heading and choose names from meaning, not appearance."
    },
    "generic-containers-and-valid-nesting": {
        simple: "div and span group content only when no specific semantic element is appropriate.",
        example: "div normally groups block-level regions; span groups inline text.",
        practice: "Close inner elements before outer elements and let semantic elements handle structure first."
    },
    "images-and-alternative-text": {
        simple: "The alt value explains why an image is included.",
        example: "Describe a useful image: “A hiker beside a mountain lake.” Use alt=\"\" for decoration.",
        practice: "Hide the image mentally. If the alt text preserves the page's meaning, it is useful."
    },
    "captions-with-figure-and-figcaption": {
        simple: "A figure groups self-contained media, and figcaption describes that media.",
        example: "An image of a garden can have alt=\"A rooftop garden\" and a caption about the photo.",
        practice: "Do not repeat exact alt text as the caption. They serve different purposes."
    },
    "responsive-images": {
        simple: "Responsive image markup lets browsers download a suitable image for screen size or resolution.",
        example: "srcset offers size choices; picture also allows a different crop or image.",
        practice: "Always keep a normal img fallback and specify dimensions."
    },
    "audio-video-and-captions": {
        simple: "Native media elements play audio and video while giving browsers useful controls.",
        example: "The track element supplies captions for spoken words and important sounds.",
        practice: "Provide controls and an alternative transcript. Do not autoplay unexpectedly."
    },
    "tables-for-tabular-data": {
        simple: "Tables present data that belongs in rows and columns.",
        example: "A study schedule is tabular data; page layout is not.",
        practice: "Use table, tr, th, and td. Keep each row logically consistent."
    },
    "accessible-table-relationships": {
        simple: "Table headings identify the data in nearby cells.",
        example: "scope=\"col\" marks a column heading; scope=\"row\" marks a row heading.",
        practice: "Add a caption and test the table by reading one data cell with its headings."
    },
    "form-structure-and-submission": {
        simple: "A form collects controls and describes how their values are sent.",
        example: "The action names the destination and method names the submission style.",
        practice: "Use name on each answer field and test a real submission."
    },
    "labels-and-grouped-controls": {
        simple: "A label tells a person what a control is for.",
        example: "The label's for value must match the input's id.",
        practice: "Use fieldset and legend to group related radio buttons or checkboxes."
    },
    "choosing-input-types": {
        simple: "Input types match the kind of answer the field requests.",
        example: "type=\"email\" is for email addresses; type=\"date\" is for calendar dates.",
        practice: "Choose meaning before appearance. Check that mobile keyboards are helpful."
    },
    "selects-text-areas-and-buttons": {
        simple: "Select and textarea accept choices or longer text; buttons perform form actions.",
        example: "A topic menu works in select, while a message belongs in textarea.",
        practice: "Label every control and make the submit button say what it does."
    },
    "built-in-form-validation": {
        simple: "Validation attributes describe rules the browser can check before submission.",
        example: "required forbids an empty answer; min and max limit a number.",
        practice: "Provide clear instructions and repeat all important checks on the server."
    },
    "form-instructions-errors-and-server-checks": {
        simple: "Forms should explain requirements and clearly identify errors.",
        example: "A username help line can show the allowed length before an error occurs.",
        practice: "Keep correct answers, move focus to the first problem, and validate submitted data again on the server."
    },
    "native-interactive-elements": {
        simple: "Built-in interactive elements include keyboard and accessibility behavior.",
        example: "details and summary create a native show-and-hide panel.",
        practice: "Prefer native patterns before recreating them with JavaScript."
    },
    "progress-meter-and-output": {
        simple: "These elements represent completion, a measurement, or a calculated result.",
        example: "progress tracks a task; meter reports a value; output shows a result.",
        practice: "Use each element for its meaning rather than for a visual style."
    },
    "templates-and-custom-data": {
        simple: "Templates store HTML for JavaScript to reuse. Data attributes store small application values.",
        example: "A list item template can be cloned; data-id=\"42\" identifies an item.",
        practice: "Do not put sensitive or critical state only in a data attribute."
    },
    "embedding-external-content-safely": {
        simple: "An iframe loads another website inside the current page.",
        example: "A sandboxed, titled iframe can reduce capabilities and improve identification.",
        practice: "Embed only trusted sources and grant only required permissions."
    },
    "language-direction-and-localization": {
        simple: "Language and direction attributes help software read text correctly.",
        example: "lang=\"ar\" identifies Arabic; dir=\"rtl\" makes its text flow right to left.",
        practice: "Test translated names, dates, numbers, and layouts in both directions."
    },
    "loading-and-performance-hints": {
        simple: "Loading hints tell browsers when resources should be requested.",
        example: "lazy loading defers an offscreen image; defer delays script execution.",
        practice: "Measure page behavior and do not preload every resource."
    },
    "accessible-html-by-default": {
        simple: "Choose HTML elements that already communicate the correct purpose.",
        example: "Use a button for an action and a link for navigation.",
        practice: "Add ARIA only to provide information native HTML cannot."
    },
    "html-untrusted-input-and-security": {
        simple: "People can bypass browser rules or submit unexpected text.",
        example: "User text shown with innerHTML can become executable markup.",
        practice: "Use textContent for plain text, encode output, and validate all input on the server."
    },
    "validate-and-debug-documents": {
        simple: "Validation checks HTML rules; browser tools show the parsed result.",
        example: "An unclosed tag may be repaired differently by a browser.",
        practice: "Fix source errors, inspect the Console and DOM, then test again."
    },
    "run-an-accessibility-review": {
        simple: "An accessibility review checks whether all people can understand and operate the page.",
        example: "Try the page with a keyboard and with text zoomed.",
        practice: "Combine automated checks with manual testing and real user feedback."
    },
    "project-publish-a-useful-article": {
        simple: "A useful article combines clear structure, supporting media, and accurate links.",
        example: "A recipe article can include headings, ingredients, steps, an image, and references.",
        practice: "Validate the final article and read it from start to finish."
    },
    "capstone-small-resource-site": {
        simple: "A resource site should help people find and understand information across several pages.",
        example: "It can combine a home page, articles, a directory, and a contact form.",
        practice: "Review structure, navigation, accessibility, security, and validation before publishing."
    },
    "data-types": {
        simple: "Data types describe what kind of value JavaScript is storing.",
        example: "Strings hold text, numbers hold numeric values, and booleans hold true or false.",
        practice: "Create one value of each common type and use console.log to inspect them."
    },
    "variables": {
        simple: "Variables give names to values so code can reuse and update them.",
        example: "Use const for a stable binding and let for a value that will change.",
        practice: "Create a score variable, increase it, and print its final value."
    },
    "functions": {
        simple: "Functions are reusable blocks of instructions.",
        example: "A function can accept a name as input and return a personalized message.",
        practice: "Write a function that adds two numbers and call it with several values."
    }
};

const lessonCodeExamples = {
    "what-html-is-for": "<h1>Learning HTML</h1>\n<p>HTML describes this content.</p>",
    "elements-tags-attributes": "<img src=\"mountain.jpg\" alt=\"A mountain beside a lake\">",
    "first-html-document": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My page</title>\n</head>\n<body>\n  <h1>Hello!</h1>\n</body>\n</html>",
    "page-metadata": "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"A short page summary\">\n  <title>Page title</title>\n</head>",
    "headings-and-paragraphs": "<h1>Course guide</h1>\n<h2>Lesson 1</h2>\n<p>Learn about headings and paragraphs.</p>",
    "text-meaning-character-references": "<p><strong>Required:</strong> use <em>at least</em> 8 characters.</p>\n<p>Use &lt; to display a less-than sign.</p>",
    "ordered-unordered-description-lists": "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n<ol>\n  <li>Plan</li>\n  <li>Build</li>\n</ol>",
    "links-and-url-paths": "<a href=\"../tutorials.html\">Back to tutorials</a>\n<a href=\"#lesson-title\">Jump to the lesson title</a>",
    "useful-link-text-and-safe-destinations": "<a href=\"guide.html\">Read the HTML guide</a>",
    "navigation-and-landmarks": "<header>Site header</header>\n<nav aria-label=\"Primary\">...</nav>\n<main>Page content</main>\n<footer>Site footer</footer>",
    "articles-sections-and-side-content": "<article>\n  <h2>Article title</h2>\n  <p>Independent article content.</p>\n</article>",
    "generic-containers-and-valid-nesting": "<div class=\"card\">\n  <span class=\"label\">Featured</span>\n  <p>Card content</p>\n</div>",
    "images-and-alternative-text": "<img src=\"garden.jpg\" alt=\"A vegetable garden beside a brick wall\">\n<img src=\"decorative-line.svg\" alt=\"\">",
    "captions-with-figure-and-figcaption": "<figure>\n  <img src=\"garden.jpg\" alt=\"Ripe tomatoes on a garden vine\">\n  <figcaption>Tomatoes harvested at the community garden.</figcaption>\n</figure>",
    "responsive-images": "<picture>\n  <source srcset=\"garden-large.jpg\" media=\"(min-width: 800px)\">\n  <img src=\"garden-small.jpg\" alt=\"A community garden\">\n</picture>",
    "audio-video-and-captions": "<video controls width=\"640\">\n  <source src=\"lesson.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"lesson-en.vtt\" srclang=\"en\" label=\"English\">\n</video>",
    "tables-for-tabular-data": "<table>\n  <caption>Study schedule</caption>\n  <tr><th scope=\"col\">Day</th><th scope=\"col\">Topic</th></tr>\n  <tr><th scope=\"row\">Monday</th><td>HTML</td></tr>\n</table>",
    "accessible-table-relationships": "<th scope=\"row\">Monday</th>\n<td>HTML</td>\n<!-- scope=\"col\" marks column headings too -->",
    "form-structure-and-submission": "<form action=\"/subscribe\" method=\"post\">\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\">\n  <button type=\"submit\">Subscribe</button>\n</form>",
    "labels-and-grouped-controls": "<fieldset>\n  <legend>Preferred course</legend>\n  <label><input type=\"radio\" name=\"course\" value=\"html\"> HTML</label>\n  <label><input type=\"radio\" name=\"course\" value=\"css\"> CSS</label>\n</fieldset>",
    "choosing-input-types": "<input type=\"email\" name=\"email\">\n<input type=\"number\" name=\"age\" min=\"13\" max=\"120\">\n<input type=\"date\" name=\"start-date\">",
    "selects-text-areas-and-buttons": "<label for=\"topic\">Topic</label>\n<select id=\"topic\" name=\"topic\">\n  <option value=\"html\">HTML</option>\n</select>\n<label for=\"message\">Message</label>\n<textarea id=\"message\" name=\"message\"></textarea>\n<button type=\"submit\">Send message</button>",
    "built-in-form-validation": "<input type=\"email\" name=\"email\" required>\n<input type=\"text\" name=\"username\" required minlength=\"3\" maxlength=\"20\">",
    "form-instructions-errors-and-server-checks": "<label for=\"username\">Username</label>\n<input id=\"username\" name=\"username\" required minlength=\"3\" aria-describedby=\"username-help\">\n<small id=\"username-help\">Use 3 to 20 characters.</small>",
    "native-interactive-elements": "<details>\n  <summary>What is HTML?</summary>\n  <p>HTML gives a page structure.</p>\n</details>",
    "progress-meter-and-output": "<progress value=\"3\" max=\"5\">3 of 5</progress>\n<meter min=\"0\" max=\"100\" value=\"72\">72%</meter>\n<output name=\"result\">42</output>",
    "templates-and-custom-data": "<template id=\"card-template\">\n  <article class=\"card\"></article>\n</template>\n<div data-course-id=\"42\">HTML Course</div>",
    "embedding-external-content-safely": "<iframe src=\"https://example.com/map\" title=\"Example location map\"\n  sandbox=\"allow-scripts\" loading=\"lazy\"></iframe>",
    "language-direction-and-localization": "<html lang=\"ar\" dir=\"rtl\">\n  <p>مرحبا بالعالم</p>\n</html>",
    "loading-and-performance-hints": "<img src=\"photo.jpg\" alt=\"A photo\" loading=\"lazy\" width=\"800\" height=\"600\">\n<script src=\"app.js\" defer></script>",
    "accessible-html-by-default": "<a href=\"guide.html\">Read the guide</a>\n<button type=\"button\">Save changes</button>",
    "html-untrusted-input-and-security": "<!-- For plain text entered by a user -->\nconst message = document.querySelector(\"#message\");\nmessage.textContent = untrustedText;",
    "validate-and-debug-documents": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Valid document</title>\n</head>\n<body>\n  <h1>Page title</h1>\n</body>\n</html>",
    "run-an-accessibility-review": "Keyboard review:\n1. Press Tab to move forward.\n2. Press Shift+Tab to move back.\n3. Activate controls with Enter or Space.",
    "project-publish-a-useful-article": "<article>\n  <h1>Making Coffee</h1>\n  <h2>Ingredients</h2>\n  <ul><li>Ground coffee</li></ul>\n  <h2>Steps</h2>\n  <ol><li>Add water.</li></ol>\n</article>",
    "capstone-small-resource-site": "<header><nav aria-label=\"Primary\">Site navigation</nav></header>\n<main><h1>Learning resources</h1></main>\n<footer>Copyright and contact</footer>",
    "data-types": "const name = \"Maya\";\nconst lessons = 36;\nconst isPublished = true;\nconst topics = [\"HTML\", \"CSS\"];",
    "variables": "let score = 0;\nconst courseName = \"HTML Foundations\";\nscore = score + 10;\nconsole.log(courseName, score);",
    "functions": "function greet(name) {\n  return `Welcome, ${name}!`;\n}\n\nconsole.log(greet(\"Maya\"));"
};

function createBeginnerGuide(slug) {
    const lesson = lessonExplanations[slug];
    const article = document.querySelector(".lesson-detail-content");
    if (!lesson || !article) return;

    const guide = document.createElement("section");
    guide.className = "lesson-beginner-guide";
    [
        ["In simple terms", lesson.simple],
        ["Example", lesson.example]
    ].forEach(function (section) {
        const heading = document.createElement("h2");
        const paragraph = document.createElement("p");
        heading.textContent = section[0];
        paragraph.textContent = section[1];
        guide.append(heading, paragraph);
    });

    if (lessonCodeExamples[slug]) {
        const codeBlock = document.createElement("pre");
        const code = document.createElement("code");
        codeBlock.className = "lesson-code-block";
        code.textContent = lessonCodeExamples[slug];
        codeBlock.appendChild(code);
        codeBlock.dataset.language = ["data-types", "variables", "functions", "html-untrusted-input-and-security"].includes(slug) ? "javascript" : "html";
        guide.appendChild(codeBlock);
    }

    const practiceHeading = document.createElement("h2");
    const practiceParagraph = document.createElement("p");
    practiceHeading.textContent = "Try it yourself";
    practiceParagraph.textContent = lesson.practice;
    guide.append(practiceHeading, practiceParagraph);

    const remember = article.querySelector("h2:last-of-type");
    if (remember) {
        article.insertBefore(guide, remember);
    } else {
        article.appendChild(guide);
    }
}

const lessonFileName = window.location.pathname.split("/").pop().replace(/\.html$/, "");
createBeginnerGuide(lessonFileName);

function encodeLessonDraft(code, language) {
    const draft = {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Code example</title>
</head>
<body>
    <h1 id="greeting">Hello, world!</h1>
    <p>Change the example, then run it.</p>
</body>
</html>`,
        css: `body {
    margin: 0;
    padding: 2rem;
    color: #1d2b23;
    background: #ffffff;
    font-family: system-ui, sans-serif;
}`,
        javascript: "",
        openPanel: language
    };

    if (language === "html") {
        draft.html = code;
    } else if (language === "css") {
        draft.css = code;
    } else if (language === "javascript") {
        draft.javascript = code;
    } else {
        draft.otherLanguage = language;
        draft.otherCodes = {};
        draft.otherCodes[language] = code;
        draft.openPanel = "other";
    }

    const bytes = new TextEncoder().encode(JSON.stringify(draft));
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + 0x8000));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

document.querySelectorAll("pre.lesson-code-block").forEach(function (codeBlock) {
    if (codeBlock.nextElementSibling && codeBlock.nextElementSibling.classList.contains("lesson-try-it")) {
        return;
    }

    const code = codeBlock.querySelector("code");
    if (!code) return;
    const language = codeBlock.dataset.language || "html";
    const languageNames = {
        html: "HTML",
        css: "CSS",
        javascript: "JavaScript",
        python: "Python",
        sql: "SQL",
        git: "Git",
        react: "React JSX",
        typescript: "TypeScript",
        nodejs: "Node.js"
    };

    const tryIt = document.createElement("button");
    tryIt.type = "button";
    tryIt.className = "lesson-try-it";
    tryIt.textContent = "Try it";
    tryIt.setAttribute(
        "aria-label",
        "Open this " + (languageNames[language] || "code") + " example in the playground in a new tab"
    );
    tryIt.addEventListener("click", function () {
        const playgroundPath = window.location.pathname.indexOf("/lessons/") === -1 ?
            "playground.html" : "../../pages/playground.html";
        const playgroundUrl = new URL(playgroundPath, window.location.href);
        playgroundUrl.hash = "code=" + encodeLessonDraft(code.textContent, language);
        window.open(playgroundUrl.href, "_blank", "noopener");
    });

    codeBlock.insertAdjacentElement("afterend", tryIt);
});
