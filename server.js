
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/chat", (req, res) => {
  res.send("JARVIS API ROUTE IS WORKING");
});
  try {
    const question = req.body.message;
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        reply: "OpenRouter API Key missing."
      });
    }

    if (!question || !question.trim()) {
      return res.status(400).json({
        reply: "Please enter a question."
      });
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            {
              role: "system",
              content: "You are Jarvis, a helpful personal assistant. Reply in the same language as the user."
            },
            {
              role: "user",
              content: question
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OPENROUTER ERROR:", data);
      return res.status(response.status).json({
        reply: data.error?.message || "OpenRouter API error"
      });
    }

    res.json({
      reply: data.choices?.[0]?.message?.content || "No answer received."
    });

  } catch (error) {
    console.error("JARVIS ERROR:", error.message);

    res.status(500).json({
      reply: "Jarvis Brain Error: " + error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Jarvis OpenRouter Brain is running!");
});
