console.log("Content script loaded");

let sidebar;
const toggleBtn = document.createElement("button");

toggleBtn.innerHTML = "💬";

toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "30px";
toggleBtn.style.right = "30px";

toggleBtn.style.width = "60px";
toggleBtn.style.height = "60px";

toggleBtn.style.borderRadius = "50%";

toggleBtn.style.border = "none";

toggleBtn.style.fontSize = "24px";

toggleBtn.style.cursor = "pointer";
toggleBtn.style.zIndex = "999999";



let sidebarVisible = true;




toggleBtn.addEventListener("click", () => {

    if (sidebarVisible) {

        sidebar.style.right = "-400px";
        toggleBtn.innerHTML = "💬";

    } else {

        sidebar.style.right = "0";
        toggleBtn.innerHTML = "✕";

    }

    sidebarVisible = !sidebarVisible;

    chrome.storage.local.set({
        sidebarVisible: sidebarVisible
    });

    console.log("Saved sidebar state:", sidebarVisible);

});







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

    sidebar = document.createElement("iframe");
    sidebar.src = chrome.runtime.getURL("sidebar.html");

    sidebar.style.position = "fixed";
    sidebar.style.top = "0";
    sidebar.style.right = "0";
    sidebar.style.transition = "right 0.3s ease";

    sidebar.style.width = "400px";
    sidebar.style.height = "100vh";

    sidebar.style.zIndex = "999999";

    sidebar.style.background = "white";
    sidebar.style.border = "none";

    document.body.appendChild(sidebar);
    document.body.appendChild(toggleBtn);

    if (!sidebarVisible) {

    sidebar.style.right = "-400px";
    toggleBtn.innerHTML = "💬";

} else {

    toggleBtn.innerHTML = "✕";

}

    //document.body.style.marginRight = "400px"; //

}

chrome.storage.local.get(
    ["sidebarVisible"],
    (result) => {

        sidebarVisible =
            result.sidebarVisible ?? true;

        console.log(
            "Loaded sidebar state:",
            sidebarVisible
        );

        createSidebar();

    }
);


