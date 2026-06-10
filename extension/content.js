console.log("Content script loaded");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "getPageInfo") {

        const article =
            document.querySelector("#mw-content-text");

        sendResponse({
            title: document.title,
            url: window.location.href,
            content: document.documentElement.outerHTML
        });

    }

});

console.log("Creating sidebar...");

function createSidebar() {

    console.log("Sidebar function running");

    const sidebar = document.createElement("iframe");

    sidebar.src = chrome.runtime.getURL("sidebar.html");

    sidebar.style.position = "fixed";
    sidebar.style.top = "0";
    sidebar.style.right = "0";

    sidebar.style.width = "400px";
    sidebar.style.height = "100vh";

    sidebar.style.zIndex = "999999";

    sidebar.style.background = "white";
    sidebar.style.border = "none";

    document.body.appendChild(sidebar);
    document.body.style.marginRight = "400px";

}

createSidebar();