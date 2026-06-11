const summarizeBtn = document.getElementById("summarizeBtn");
const output = document.getElementById("output");
const askBtn = document.getElementById("askBtn");
const questionInput = document.getElementById("questionInput");
const newChatBtn = document.getElementById("newChatBtn");

let currentPageKey = "";

// Set current page key
async function setCurrentPageKey() {
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });
    currentPageKey = "chat_" + tab.url;
}

// Save chat to storage
function saveChat() {
    if (!currentPageKey) return;
    chrome.storage.local.set({
        [currentPageKey]: output.innerHTML
    });
}

// Load chat from storage
function loadChat() {
    chrome.storage.local.get(
        [currentPageKey],
        (result) => {
            if (result[currentPageKey]) {
                output.innerHTML = result[currentPageKey];
            } else {
                output.innerHTML = "";
            }
        }
    );
}

// Initialize on load
(async () => {
    await setCurrentPageKey();
    loadChat();
})();

// Summarize button
summarizeBtn.addEventListener("click", async () => {

    output.textContent = "Reading page...";

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.tabs.sendMessage(
        tab.id,
        { action: "getPageInfo" },
        async (response) => {

            if (chrome.runtime.lastError) {
                output.textContent = chrome.runtime.lastError.message;
                return;
            }

            try {
                output.textContent = "Summarizing...";
                const apiResponse = await fetch(
                    "http://localhost:3000/summarize",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            title: response.title,
                            content: response.content
                        })
                    }
                );

                const data = await apiResponse.json();

                output.innerHTML = `<p><strong>Summary:</strong></p><p>${data.summary}</p>`;
                saveChat();

            } catch (error) {
                output.textContent = "Backend connection failed.";
                console.error(error);
            }
        }
    );

});

// Ask button
askBtn.addEventListener("click", async () => {

    const question = questionInput.value.trim();

    if (!question) return;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.tabs.sendMessage(
        tab.id,
        { action: "getPageInfo" },
        async (response) => {

            if (chrome.runtime.lastError) {
                output.textContent = chrome.runtime.lastError.message;
                return;
            }

            try {
                const apiResponse = await fetch(
                    "http://localhost:3000/ask",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            title: response.title,
                            content: response.content,
                            question: question,
                            chatHistory: output.innerText
                        })
                    }
                );

                const data = await apiResponse.json();

                output.innerHTML = `
                    <p><strong>You:</strong> ${question}</p>
                    <p><strong>AI:</strong> ${data.answer}</p>
                    <hr>
                ` + output.innerHTML;

                saveChat();
                questionInput.value = "";

            } catch (error) {
                output.textContent = "Backend connection failed.";
                console.error(error);
            }
        }
    );

});

// Enter key listener
questionInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        askBtn.click();
    }
});

// New chat button
newChatBtn.addEventListener("click", () => {
    if (!confirm("Start a new chat?")) {
        return;
    }
    output.innerHTML = "";
    chrome.storage.local.remove(currentPageKey);
});