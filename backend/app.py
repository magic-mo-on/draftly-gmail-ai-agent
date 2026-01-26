
from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
import os

print("OPENAI_API_KEY loaded:", bool(os.getenv("OPENAI_API_KEY")))

app = Flask(__name__)
CORS(app)

# Set your OpenAI API key here or via environment variable
openai.api_key = os.getenv("OPENAI_API_KEY")
@app.route("/ai/draft", methods=["POST"])
def generate_draft():
    data = request.get_json()
    email_body = data.get("body", "")

    if not email_body:
        return jsonify({"draft": "Could not read email content."})

    prompt = (
        "Write a short, polite reply to this email:\n\n"
        + email_body
    )

    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}]
        )

        reply = response.choices[0].message.content.strip()
        return jsonify({"draft": reply})

    except Exception as e:
        print("OpenAI error:", e)
        return jsonify({
            "draft": "Sorry, I could not generate a reply right now."
        })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
