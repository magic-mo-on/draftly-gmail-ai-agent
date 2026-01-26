Draftly – Gmail AI Reply Agent (Dockerized)

Draftly is a Chrome extension powered by an AI backend that helps users generate smart, context-aware email replies directly inside Gmail. The backend is built using Flask and OpenAI and is fully containerized using Docker for consistent and portable execution.

--------------------------------------------------
PROJECT OVERVIEW
--------------------------------------------------
Draftly allows users to:
- Open an email in Gmail
- Click a “Draft Reply with AI” button
- Automatically generate a professional reply inside the Gmail compose box

The system is divided into:
- Chrome Extension (Frontend)
- Dockerized Flask Backend
- OpenAI API for AI text generation

--------------------------------------------------
HIGH-LEVEL ARCHITECTURE
--------------------------------------------------
Chrome Extension (Gmail UI)
        |
        | HTTP POST
        v
Dockerized Flask Backend
        |
        | API Call
        v
OpenAI API

--------------------------------------------------
TECH STACK
--------------------------------------------------
Frontend:
- Chrome Extension (Manifest V3)
- JavaScript
- Gmail DOM integration

Backend:
- Python
- Flask
- Flask-CORS
- OpenAI Python SDK (pinned version)

DevOps:
- Docker
- Dockerfile based containerization

--------------------------------------------------
PROJECT STRUCTURE
--------------------------------------------------
draftly/
├── chrome-extension/
│   ├── manifest.json
│   ├── content.js
│   ├── styles.css
│   ├── background.js
│   ├── popup.html
│   └── popup.js
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .dockerignore
│   └── README.txt
│
└── README.txt

--------------------------------------------------
BACKEND API
--------------------------------------------------
Endpoint:
POST /ai/draft

Request Body:
{
  "body": "Email content text"
}

Response:
{
  "draft": "AI-generated reply text"
}

--------------------------------------------------
RUNNING THE BACKEND USING DOCKER
--------------------------------------------------

Prerequisites:
- Docker Desktop installed and running
- Chrome browser
- OpenAI API key

Step 1: Build Docker Image
cd backend
docker build -t draftly-backend .

Step 2: Run Docker Container
docker run -p 5000:5000 -e OPENAI_API_KEY=YOUR_API_KEY draftly-backend

Expected output:
OPENAI_API_KEY loaded: True
Running on http://0.0.0.0:5000

--------------------------------------------------
VERIFY BACKEND
--------------------------------------------------
Open browser and visit:
http://localhost:5000/ai/draft

Expected:
Method Not Allowed (405)

--------------------------------------------------
CHROME EXTENSION SETUP
--------------------------------------------------
1. Open Chrome
2. Go to chrome://extensions
3. Enable Developer Mode
4. Click Load unpacked
5. Select chrome-extension folder

--------------------------------------------------
USING DRAFTLY IN GMAIL
--------------------------------------------------
1. Ensure Docker backend is running
2. Open Gmail
3. Open an email
4. Click Reply
5. Click Draft Reply with AI
6. AI-generated reply appears in compose box

--------------------------------------------------
SECURITY
--------------------------------------------------
- API key passed using environment variables
- No emails stored
- Data processed in-memory only