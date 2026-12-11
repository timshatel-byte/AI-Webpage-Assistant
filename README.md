# AI Webpage Assistant

Summarize an open webpage or ask questions about it from Chrome, using a local Ollama model. This is a Manifest V3 extension with a separate Node.js backend, not a hosted service or Chrome Web Store release.

## What it does

- Captures page text and sends it to the local API when you choose **Summarize** or **Ask**.
- Uses **Llama 3.2 3B** in Ollama to answer with page context. The backend passes up to 5,000 characters of cleaned text to the model.
- Keeps conversations per URL in Chrome’s local extension storage. Use **New Chat** to clear the current page’s conversation.

```text
Chrome extension → Express API on port 3000 → Ollama on localhost:11434
```

## Run locally

Install Chrome, [Ollama](https://ollama.com/), and Node.js 24. Start Ollama and use a terminal from this repository:

```sh
ollama pull llama3.2:3b
cd backend
npm ci
node server.js
```

Open `http://localhost:3000/health` to check that the API is reachable. In Chrome, open `chrome://extensions`, turn on **Developer mode**, select **Load unpacked**, and choose the [extension](extension/) folder. Refresh a normal article page and open the extension from the toolbar.

## Source and limitations

| Path | Role |
| --- | --- |
| [extension](extension/) | Browser UI, page extraction and local chat storage |
| [backend/server.js](backend/server.js) | Health, summary and question endpoints |
| [backend/services/ollamaService.js](backend/services/ollamaService.js) | Local Ollama connection and model selection |

This prototype requests access to all websites and stores page-specific chat locally. Use it in a test browser profile on non-sensitive pages. The backend currently has no sign-in and permits cross-origin requests; keep it firewalled and do not expose port 3000 beyond your own machine. The extension renders response markup and is not hardened for untrusted pages. Answers may omit content or be wrong, and Chrome does not allow content scripts on some internal pages.
