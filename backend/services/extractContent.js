const { Readability } = require("@mozilla/readability");
const { JSDOM } = require("jsdom");

function extractContent(html) {

    const dom = new JSDOM(html);

    const reader = new Readability(dom.window.document);

    const article = reader.parse();

    return article
        ? article.textContent
        : "Could not extract content";
}

module.exports = extractContent;