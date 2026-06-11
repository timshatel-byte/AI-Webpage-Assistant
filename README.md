# AI Webpage Assistant

AI Webpage Assistant is a Chrome Extension that allows users to interact with any webpage using a locally hosted Large Language Model (LLM) through Ollama.

Instead of manually reading long articles, users can summarize webpages, ask questions about page content, and maintain page-specific conversations directly inside a sidebar.

## Features

* AI-powered webpage summarization
* Ask questions about webpage content
* Context-aware conversations
* Persistent chat history
* Separate memory for each webpage
* Local AI processing using Ollama
* Chrome Extension sidebar interface
* Node.js and Express backend
* Privacy-friendly (data stays on your machine)

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* Chrome Extensions Manifest V3

### Backend

* Node.js
* Express.js

### AI

* Ollama
* Llama 3.2 (3B)

### Storage

* Chrome Storage API

## Project Structure

```text
AI-Webpage-Assistant
│
├── backend
│   ├── services
│   ├── server.js
│   ├── package.json
│
├── extension
│   ├── sidebar.html
│   ├── sidebar.js
│   ├── content.js
│   ├── background.js
│   ├── manifest.json
│
└── README.md
```

## How It Works

1. User opens a webpage.
2. The extension injects a sidebar.
3. Webpage content is extracted using a content script.
4. Content is sent to the Node.js backend.
5. The backend communicates with Ollama.
6. The AI generates summaries and answers.
7. Conversations are stored using Chrome Storage API.

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/timshatel-byte/AI-Webpage-Assistant.git
cd AI-Webpage-Assistant
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Start Ollama

Make sure Ollama is installed and running.

Example:

```bash
ollama run llama3.2:3b
```

### 4. Start Backend Server

```bash
node server.js
```

Backend runs on:

```text
http://localhost:3000
```

### 5. Load Extension

1. Open Chrome
2. Go to chrome://extensions
3. Enable Developer Mode
4. Click "Load unpacked"
5. Select the extension folder

## Current Features

* Summarize webpage content
* Ask questions about a webpage
* Context-aware AI responses
* Persistent conversations
* Page-specific memory
* New Chat functionality
* Sidebar interface

## Future Improvements

* Dark Mode UI
* Collapsible Sidebar
* Explain Selected Text
* Export Conversations
* Multi-model Support
* AI Writing Assistance
* Translation Features

## Author

Suraj Singh

GitHub:
https://github.com/timshatel-byte
