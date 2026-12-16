
window.askJarvis = async function () {
  const message = document.getElementById("message");
  const reply = document.getElementById("reply");
  const status = document.getElementById("status");

  const question = message.value.trim();

  if (!question) {
    reply.textContent = "Please speak or type something!";
    return;
  }

  status.textContent = "PROCESSING...";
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
      throw new Error(data.reply || "Server error");
    }

    reply.textContent = data.reply || "No answer received.";

  } catch (error) {
    reply.textContent = "ERROR: " + error.message;
  }

  status.textContent = "SYSTEM READY";
};

window.startVoice = function () {
  const Recognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  const reply = document.getElementById("reply");
  const status = document.getElementById("status");
  const message = document.getElementById("message");

  if (!Recognition) {
    reply.textContent = "Voice recognition not supported.";
    return;
  }

  const recognition = new Recognition();

  recognition.lang = "hi-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = function () {
    status.textContent = "LISTENING...";
    reply.textContent = "Jarvis is listening. Speak now!";
  };

  recognition.onresult = function (event) {
    const spokenText = event.results[0][0].transcript;

    message.value = spokenText;
    status.textContent = "PROCESSING...";

    window.askJarvis();
  };

  recognition.onerror = function (event) {
    status.textContent = "VOICE ERROR";
    reply.textContent = "Voice error: " + event.error;
  };

  recognition.onend = function () {
    if (status.textContent === "LISTENING...") {
      status.textContent = "SYSTEM READY";
    }
  };

  try {
    recognition.start();
  } catch (error) {
    reply.textContent = "Could not start microphone: " + error.message;
  }
};
