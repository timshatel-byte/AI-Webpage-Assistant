const summarizeBtn = document.getElementById("summarizeBtn");
const askBtn = document.getElementById("askBtn");
const questionInput = document.getElementById("questionInput");
const output = document.getElementById("output");
const newChatBtn = document.getElementById("newChatBtn");

let currentPageKey = "";

// -----------------------------
// PAGE KEY
// -----------------------------

async function setCurrentPageKey() {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    currentPageKey = "chat_" + tab.url;
}

// -----------------------------
// SAVE CHAT
// -----------------------------

function saveChat() {

    if (!currentPageKey) return;

    chrome.storage.local.set({
        [currentPageKey]: output.innerHTML
    });
}

// -----------------------------
// LOAD CHAT
// -----------------------------

function loadChat() {

    chrome.storage.local.get(
        [currentPageKey],
        (result) => {

            if (result[currentPageKey]) {

                output.innerHTML =
                    result[currentPageKey];

            } else {

                output.innerHTML = "";
            }
        }
    );
}

// -----------------------------
// INITIALIZE
// -----------------------------

(async () => {

    await setCurrentPageKey();

    loadChat();

})();

// -----------------------------
// SUMMARIZE PAGE
// -----------------------------

summarizeBtn.addEventListener("click", async () => {

    output.innerHTML = `
        <div class="ai-message">
            Reading page...
        </div>
    ` + output.innerHTML;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.tabs.sendMessage(
        tab.id,
        { action: "getPageInfo" },
        async (response) => {

            if (chrome.runtime.lastError) {

                output.innerHTML = `
                    <div class="ai-message">
                        ${chrome.runtime.lastError.message}
                    </div>
                ` + output.innerHTML;

                return;
            }

            try {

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

                output.innerHTML = `
                    <div class="ai-message">
                        ${data.summary}
                    </div>
                ` + output.innerHTML;

                saveChat();

            } catch (error) {

                console.error(error);

                output.innerHTML = `
                    <div class="ai-message">
                        ${error.message}
                    </div>
                ` + output.innerHTML;
            }
        }
    );
});

// -----------------------------
// ASK QUESTION
// -----------------------------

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

                output.innerHTML = `
                    <div class="ai-message">
                        ${chrome.runtime.lastError.message}
                    </div>
                ` + output.innerHTML;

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
                    <div class="user-message">
                        ${question}
                    </div>

                    <div class="ai-message">
                        ${data.answer}
                    </div>
                ` + output.innerHTML;

                saveChat();

                questionInput.value = "";

                output.scrollTop = 0;

            } catch (error) {

                console.error(error);

                output.innerHTML = `
                    <div class="ai-message">
                        ${error.message}
                    </div>
                ` + output.innerHTML;
            }
        }
    );
});

// -----------------------------
// ENTER KEY
// -----------------------------

questionInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        askBtn.click();
    }
});

// -----------------------------
// NEW CHAT
// -----------------------------

newChatBtn.addEventListener("click", () => {

    if (!confirm("Start a new chat?")) {
        return;
    }

    output.innerHTML = "";

    chrome.storage.local.remove(currentPageKey);
});