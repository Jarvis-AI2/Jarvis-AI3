
window.askJarvis = async function () {
  const message = document.getElementById("message");
  const reply = document.getElementById("reply");
  const status = document.getElementById("status");

  const question = message.value.trim();

  if (!question) {
    reply.textContent = "Please type a message!";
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
      throw new Error(data.error || data.reply || "Server error");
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
  const message = document.getElementById("message");

  if (!Recognition) {
    reply.textContent = "Voice not supported.";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "en-IN";

  recognition.onresult = (event) => {
    message.value = event.results[0][0].transcript;
    window.askJarvis();
  };

  recognition.start();
};
