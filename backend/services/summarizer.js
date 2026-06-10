function summarize(content) {

    const cleanedContent = content
        .replace(/\s+/g, " ")
        .trim();

    const sentences =
        cleanedContent.split(/[.!?]+/);

    const summary =
        sentences
            .slice(0, 5)
            .join(". ");

    return summary;
}

module.exports = summarize;