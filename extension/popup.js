const summarizeBtn = document.getElementById("summarizeBtn");
const output = document.getElementById("output");
const askBtn = document.getElementById("askBtn");
const questionInput = document.getElementById("questionInput");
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
                        question: question
                    })
                }
            );

            const data = await apiResponse.json();

     output.innerHTML = `
<p><strong>You:</strong> ${question}</p>
<p><strong>AI:</strong> ${data.answer}</p>
<hr>
` + output.innerHTML;
        }
    );

});
questionInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        askBtn.click();
    }

});