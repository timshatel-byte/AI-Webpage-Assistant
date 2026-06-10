const axios = require("axios");

async function askOllama(prompt) {

    const response = await axios.post(
        "http://localhost:11434/api/generate",
        {
            model: "llama3.2:3b",
            prompt: prompt,
            stream: false
        }
    );

    return response.data.response;
}

module.exports = askOllama;