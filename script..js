
const statusText = document.getElementById("status");
const reply = document.getElementById("reply");
const message = document.getElementById("message");

async function askJarvis() {
  const question = message.value.trim();

  if (!question) {
    reply.textContent = "Please enter a message.";
    return;
  }

  statusText.textContent = "PROCESSING...";
  reply.textContent = "Jarvis is thinking...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: question })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    reply.textContent = data.reply || "No reply received.";

    speak(reply.textContent);

  } catch (error) {
    reply.textContent = "Error: " + error.message;
  } finally {
    statusText.textContent = "SYSTEM READY";
  }
}

function speak(text) {
  if (!window.speechSynthesis) return;

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  window.speechSynthesis.speak(speech);
}

function startVoice() {
  const Recognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!Recognition) {
    reply.textContent = "Voice not supported.";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "en-IN";

  recognition.onresult = (event) => {
    message.value = event.results[0][0].transcript;
    askJarvis();
  };

  recognition.start();
}
