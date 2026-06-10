const summarizeBtn = document.getElementById("summarizeBtn");
const output = document.getElementById("output");
const askBtn = document.getElementById("askBtn");
const questionInput = document.getElementById("questionInput");
const newChatBtn = document.getElementById("newChatBtn");

let currentPageKey = "";

function saveChat() {

    chrome.storage.local.set({
        [currentPageKey]: output.innerHTML
    });

}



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
async function setCurrentPageKey() {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    currentPageKey = "chat_" + tab.url;

    console.log("Current page key:", currentPageKey);

}
(async () => {

    await setCurrentPageKey();

    loadChat();

})();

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

            output.textContent = "Sending to backend...";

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

                output.textContent = data.summary;

            } catch (error) {

                output.textContent =
                    "Backend connection failed.";

                console.error(error);
            }

        }
    );

});
askBtn.addEventListener("click", async () => {

    const question = questionInput.value;


    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.tabs.sendMessage(
        tab.id,
        { action: "getPageInfo" },
        async (response) => {

            if (chrome.runtime.lastError) {
                output.textContent =
                    chrome.runtime.lastError.message;
                return;
            }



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
        }
    );

});
questionInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        askBtn.click();
    }
newChatBtn.addEventListener("click", () => {

    output.innerHTML = "";

    chrome.storage.local.remove(currentPageKey);

});

});

