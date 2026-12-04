(function () {
    "use strict";

    const courses = {
        html: {
            title: "HTML",
            icon: "</>",
            level: "Beginner",
            intro: "HTML is the standard markup language for Web pages. W3Schools describes HTML as the starting point for creating your own website because it gives content its structure and meaning.",
            source: "https://www.w3schools.com/html/default.asp",
            topics: ["HTML elements and document structure", "Headings, paragraphs, links, lists, and images", "Tables and forms", "Semantic HTML and accessibility", "Media, page sections, and HTML references"],
            quickStart: "Every HTML page begins with a document type, root element, head, and body. Add visible content inside the body and use elements that describe the content.",
            example: "<!DOCTYPE html>\n<html>\n<head>\n  <title>My first page</title>\n</head>\n<body>\n  <h1>Hello, world!</h1>\n  <p>This is my website.</p>\n</body>\n</html>",
            practiceTitle: "Create a personal profile page",
            practice: "Use headings, a paragraph, an image, a list, and a link. Then validate the page structure and review its alternative text."
        },
        css: {
            title: "CSS",
            icon: "#",
            level: "Beginner",
            intro: "CSS controls the presentation of HTML: layout, colors, typography, spacing, backgrounds, and responsive behavior across screen sizes.",
            source: "https://www.w3schools.com/css/default.asp",
            topics: ["Selectors and the cascade", "Colors, typography, backgrounds, and borders", "The box model", "Flexbox and grid layouts", "Responsive design and transitions"],
            quickStart: "CSS uses a selector to target an HTML element, followed by declarations that set property and value pairs.",
            example: "h1 {\n  color: #557634;\n  font-size: 42px;\n}\n\n.container {\n  display: grid;\n  gap: 24px;\n}",
            practiceTitle: "Style a responsive profile card",
            practice: "Build a card with a name, image, introduction, and call-to-action. Add hover styles and switch to a one-column layout on small screens."
        },
        javascript: {
            title: "JavaScript",
            icon: "JS",
            level: "Beginner",
            intro: "JavaScript makes web pages interactive. It works with browser objects and the document to respond to events, update content, manage data, and connect to APIs.",
            source: "https://www.w3schools.com/js/default.asp",
            topics: ["Variables, values, operators, and functions", "Conditions and loops", "Arrays and objects", "DOM selection and events", "Fetch, modules, classes, and async code"],
            quickStart: "Use a variable to hold a value, define a function for reusable behavior, and connect it to a browser event.",
            example: "const button = document.querySelector(\"#save\");\nconst status = document.querySelector(\"#status\");\n\nbutton.addEventListener(\"click\", () => {\n  status.textContent = \"Changes saved\";\n});",
            practiceTitle: "Build an interactive to-do list",
            practice: "Let people add and complete tasks. Store the tasks in local storage and show clear feedback when the list changes."
        },
        "web-development": {
            title: "Web Development",
            icon: "⌘",
            level: "Intermediate",
            intro: "Web development combines HTML, CSS, and JavaScript to create complete, responsive experiences that are usable and accessible across devices.",
            source: "https://www.w3schools.com/where_to_start.asp",
            topics: ["Page structure and semantic HTML", "Responsive CSS layout", "JavaScript interaction and browser APIs", "Forms and data", "Testing, deployment, and maintenance"],
            quickStart: "Start with semantic HTML for content, add CSS for a responsive layout, and use JavaScript only to add the behavior that plain HTML and CSS cannot provide.",
            example: "<main>\n  <article>\n    <h1>My project</h1>\n    <p>Built with HTML, CSS, and JavaScript.</p>\n  </article>\n</main>",
            practiceTitle: "Publish a useful small website",
            practice: "Create a multi-section site with clear navigation, one interactive feature, a mobile layout, and meaningful page titles."
        },
        python: {
            title: "Python",
            icon: "Py",
            level: "Beginner+",
            intro: "Python is a readable general-purpose language used for scripting, automation, data analysis, web applications, testing, and many other kinds of software.",
            source: "https://www.w3schools.com/python/default.asp",
            topics: ["Syntax, variables, and data types", "Conditions and loops", "Functions and collections", "Modules and file handling", "Error handling and packages"],
            quickStart: "Python statements are written in readable lines and indentation defines code blocks.",
            example: "name = \"Maya\"\nscores = [82, 91, 77]\n\nprint(f\"{name}'s average: {sum(scores) / len(scores):.1f}\")",
            practiceTitle: "Create a quiz application",
            practice: "Store questions and answers, ask each question, calculate a score, and print a final summary."
        },
        sql: {
            title: "SQL",
            icon: "SQL",
            level: "Beginner",
            intro: "SQL is used to store, retrieve, update, and manage data in relational databases through tables, columns, constraints, and queries.",
            source: "https://www.w3schools.com/sql/default.asp",
            topics: ["SELECT and WHERE", "Ordering and limiting results", "JOIN and table relationships", "GROUP BY and aggregate functions", "INSERT, UPDATE, and DELETE"],
            quickStart: "Use SELECT to choose columns and FROM to choose a table. WHERE filters rows before a result is returned.",
            example: "SELECT title, author, rating\nFROM books\nWHERE rating >= 4\nORDER BY rating DESC;",
            practiceTitle: "Query a book library",
            practice: "Create a books table and retrieve titles by author, year, rating, and category. Use joins if your data has multiple tables."
        },
        git: {
            title: "Git",
            icon: "Git",
            level: "Beginner",
            intro: "Git is a distributed version-control system for tracking code changes, comparing versions, experimenting safely, and collaborating through shared repositories.",
            source: "https://www.w3schools.com/git/default.asp",
            topics: ["Repositories and the working tree", "Status, staging, and commits", "Branches and merging", "Remote repositories", "History and conflict resolution"],
            quickStart: "Check status, stage related files, and create a focused commit that explains what changed.",
            example: "git status\ngit add index.html\ngit commit -m \"Add page structure\"\ngit log --oneline",
            practiceTitle: "Manage a small project",
            practice: "Initialize a repository, create a feature branch, make a commit, merge it, and review the project history."
        },
        react: {
            title: "React",
            icon: "R",
            level: "Intermediate",
            intro: "React is a JavaScript library for building user interfaces from reusable components that react to state, props, events, and application data.",
            source: "https://www.w3schools.com/react/default.asp",
            topics: ["Components and JSX", "Props and state", "Events and conditional rendering", "Lists and keys", "Effects and forms"],
            quickStart: "Components return UI from JavaScript data. Props pass values into a component, while state stores values that can change.",
            example: "function Greeting({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}",
            practiceTitle: "Build a product list",
            practice: "Create reusable cards, filter products by category, and add a button that manages one shared state."
        },
        typescript: {
            title: "TypeScript",
            icon: "TS",
            level: "Intermediate",
            intro: "TypeScript adds a static type system to JavaScript and provides editor tools that help catch mistakes before code reaches the browser.",
            source: "https://www.w3schools.com/typescript/default.asp",
            topics: ["Types and annotations", "Objects and interfaces", "Arrays and unions", "Functions and generics", "Type narrowing and configuration"],
            quickStart: "Use a type annotation to describe the shape or allowed values of a variable, parameter, or return value.",
            example: "interface Course {\n  title: string;\n  lessons: number;\n}\n\nconst course: Course = {\n  title: \"TypeScript\",\n  lessons: 20\n};",
            practiceTitle: "Convert a JavaScript feature",
            practice: "Take a small data-driven page and add interfaces, function types, and union types until the project type-checks."
        },
        nodejs: {
            title: "Node.js",
            icon: "N",
            level: "Intermediate",
            intro: "Node.js runs JavaScript outside the browser. It is commonly used for command-line tools, APIs, build systems, and server-side applications.",
            source: "https://www.w3schools.com/nodejs/default.asp",
            topics: ["Node modules and package management", "The file system", "HTTP servers and routing", "Events and streams", "Environment variables and API services"],
            quickStart: "Create a Node process with JavaScript, use modules for organization, and expose a feature through an HTTP route when building a service.",
            example: "const http = require(\"node:http\");\n\nconst server = http.createServer((request, response) => {\n  response.writeHead(200, { \"Content-Type\": \"text/plain\" });\n  response.end(\"Hello from Node.js\");\n});\n\nserver.listen(3000);",
            practiceTitle: "Create a simple API",
            practice: "Build routes that return a list of courses and one course by identifier. Validate input and return useful HTTP status codes."
        },
        "web-security": {
            title: "Web Security",
            icon: "Sec",
            level: "Intermediate",
            intro: "Web security protects sites and users from risks such as untrusted input, unsafe dependencies, cross-site scripting, injection, and excessive permissions.",
            source: "https://www.w3schools.com/cybersecurity/default.asp",
            topics: ["HTTPS and secure configuration", "Input validation and output encoding", "Authentication and authorization", "XSS and injection defenses", "Cookies, headers, and dependency security"],
            quickStart: "Treat every browser or API input as untrusted. Validate it at the server and encode content before placing it in HTML.",
            example: "const safeName = escapeHtml(userInput);\n// Escape output before inserting it into page HTML.\n// Validate and authorize actions on the server too.",
            practiceTitle: "Review a small form",
            practice: "Map each field to a validation rule, define who can submit it, and add a threat checklist before and after deployment."
        },
        publishing: {
            title: "Publish a Website",
            icon: "Web",
            level: "Beginner",
            intro: "Publishing moves a tested website onto a publicly available host and gives it a domain, HTTPS, an upload process, and a way to recover from failures.",
            source: "https://www.w3schools.com/howto/howto_website.asp",
            topics: ["Choose a static or application host", "Prepare folders and production assets", "Configure a domain and HTTPS", "Deploy and verify the release", "Keep backups and update safely"],
            quickStart: "Prepare relative links and optimized assets, publish the built files to a host, then test the live page on desktop and mobile.",
            example: "<link rel=\"stylesheet\" href=\"css/style.css\">\n<script src=\"js/main.js\" defer></script>",
            practiceTitle: "Deploy a finished practice page",
            practice: "Choose a host, publish the project, configure HTTPS, test every route and link, and document how future updates are deployed."
        }
    };

    const slug = new URLSearchParams(window.location.search).get("course");
    const course = courses[slug];

    const metaDescription = document.querySelector('meta[name="description"]');
    const socialTitle = document.querySelector('meta[property="og:title"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');

    const setText = function (id, text) {
        const element = document.getElementById(id);
        if (element) element.textContent = text;
    };

    if (!course) {
        const title = "Course not found | Tutocode";
        const description = "This course link is unavailable. Browse the Tutocode tutorials to choose another learning path.";

        document.title = title;
        if (metaDescription) metaDescription.content = description;
        if (socialTitle) socialTitle.content = title;
        if (socialDescription) socialDescription.content = description;

        setText("courseDetailTitle", "Course not found");
        setText("courseDetailLevel", "");
        setText("courseDetailIntro", description);

        const sourceLink = document.getElementById("courseSourceLink");
        if (sourceLink) sourceLink.hidden = true;

        document.querySelector(".course-detail-grid").hidden = true;
        document.querySelector(".course-detail-practice").hidden = true;
        document.querySelector(".course-source-note").hidden = true;
        return;
    }

    document.title = course.title + " Course | Tutocode";
    if (metaDescription) metaDescription.content = course.intro;
    if (socialTitle) socialTitle.content = course.title + " Course | Tutocode";
    if (socialDescription) socialDescription.content = course.intro;

    setText("courseDetailIcon", course.icon);
    setText("courseDetailLevel", course.level);
    setText("courseDetailTitle", course.title);
    setText("courseDetailIntro", course.intro);
    setText("courseQuickStart", course.quickStart);
    setText("coursePracticeTitle", course.practiceTitle);
    setText("coursePractice", course.practice);
    setText("courseSourceNote", "Course overview organized from " + course.title + " reference material published by W3Schools.");

    const sourceLink = document.getElementById("courseSourceLink");
    if (sourceLink) sourceLink.href = course.source;

    const topics = document.getElementById("courseTopics");
    if (topics) {
        topics.innerHTML = "";
        course.topics.forEach(function (topic) {
            const item = document.createElement("li");
            item.textContent = topic;
            topics.appendChild(item);
        });
    }

    const example = document.getElementById("courseExample");
    if (example && course.example) {
        example.hidden = false;
        const code = example.querySelector("code");
        if (code) code.textContent = course.example;
    }
})();
