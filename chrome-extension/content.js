
console.log("Draftly Gmail AI Reply Agent loaded");

function getEmailBody() {
  const emailContainers = document.querySelectorAll("div[role='listitem']");
  if (!emailContainers.length) return "";

  const lastEmail = emailContainers[emailContainers.length - 1];
  const textElements = lastEmail.querySelectorAll("div[dir='ltr']");

  let emailText = "";
  textElements.forEach(el => {
    if (el.innerText.trim()) {
      emailText += el.innerText + "\n";
    }
  });

  return emailText.trim();
}

function insertDraft(text) {
  const replyBox = document.querySelector("div[role='textbox']");
  if (!replyBox) {
    alert("Please click Reply first");
    return;
  }
  replyBox.innerText = text;
}

async function generateDraft() {
  const emailText = getEmailBody();
  if (!emailText) {
    alert("Could not read email content");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/ai/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: emailText })
    });

    const data = await response.json();
    if (!data || !data.draft) {
	alert("Failed to generate AI reply");
	return;
}

	insertDraft(data.draft);

  } catch (error) {
    alert("AI draft generation failed. Is backend running?");
    console.error(error);
  }
}

function addDraftlyButton() {
  const sendButton = document.querySelector("div[role='button'][data-tooltip^='Send']");
  if (!sendButton) return;

  if (document.getElementById("draftly-btn")) return;

  const btn = document.createElement("button");
  btn.id = "draftly-btn";
  btn.innerText = "Draft Reply with AI";
  btn.style.marginRight = "8px";
  btn.onclick = generateDraft;

  sendButton.parentElement.prepend(btn);
}

setInterval(addDraftlyButton, 2000);
