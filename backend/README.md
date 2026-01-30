# Draftly Backend

This is the backend server for the Draftly Gmail AI Reply Agent.

## Setup Instructions

1. Create a virtual environment (recommended)
   python -m venv venv
   source venv/bin/activate  (Windows: venv\Scripts\activate)

2. Install dependencies
   pip install -r requirements.txt

3. Set your OpenAI API key
   export OPENAI_API_KEY=your_key_here
   (Windows PowerShell)
   setx OPENAI_API_KEY "your_key_here"

4. Run the server
   python app.py

Server will run at:
   http://localhost:5000

Endpoint used by Chrome extension:
   POST /ai/draft

Final Submission branch