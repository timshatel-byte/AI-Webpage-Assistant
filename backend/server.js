const express = require("express");
const cors = require("cors");
const askOllama = require("./services/ollamaService");
const extractContent = require("./services/extractContent");
const app = express();

app.use(cors());

app.use(express.json({
    limit: "10mb"
}));

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Backend is running"
    });
});




app.post("/summarize", async (req, res) => {

    try {

        const { title, content } = req.body;

        const cleanContent = extractContent(content);

        const prompt = `
Summarize the following webpage in simple bullet points.

Title:
${title}

Content:
${cleanContent.substring(0, 5000)}
`;

        const summary = await askOllama(prompt);

        res.json({
            summary
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            summary: "Summary generation failed."
        });

    }

});








app.post("/ask", async (req, res) => {

    try {

       const {
    title,
    content,
    question,
    chatHistory
} = req.body;

        const cleanContent = extractContent(content);

        const prompt = `
You are an AI assistant chatting about a webpage.

Rules:
- Use the webpage content.
- Use previous conversation context when relevant.
- If the answer is not on the page, say:
"I could not find that information on this page."

Previous Conversation:
${chatHistory}

Page Title:
${title}

Page Content:
${cleanContent.substring(0, 5000)}

Current Question:
${question}
`;

        const answer = await askOllama(prompt);

        res.json({
            answer
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            answer: "Failed to answer question."
        });

    }

});

app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});