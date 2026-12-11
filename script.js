
const statusText = document.getElementById("status");
const reply = document.getElementById("reply");
const message = document.getElementById("message");

function startVoice() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    reply.textContent = "Voice recognition is not supported.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.onstart = () => statusText.textContent = "LISTENING...";
  recognition.onresult = (event) => {
    message.value = event.results[0][0].transcript;
    askJarvis();
  };
  recognition.onerror = () => statusText.textContent = "VOICE ERROR";
  recognition.onend = () => statusText.textContent = "SYSTEM READY";
  recognition.start();
}

async function askJarvis() {
  const question = message.value.trim();

  if (!question) {
    reply.textContent = "Please enter a question.";
    return;
  }

  reply.textContent = "Jarvis is thinking...";
  statusText.textContent = "PROCESSING...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question })
    });

    if (!response.ok) throw new Error("AI server not connected");

    const data = await response.json();
    reply.textContent = data.reply || "No response received.";
    speak(data.reply || "No response received.");
  } catch (error) {
    reply.textContent = "Jarvis Brain is not connected yet.";
  }

  statusText.textContent = "SYSTEM READY";
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  window.speechSynthesis.speak(speech);
}
