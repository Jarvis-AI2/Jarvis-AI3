
const express = require("express");
const path = require("path");
const OpenAI = require("openai");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/chat", async (req, res) => {
  try {
    const question = req.body.message;

    if (!question || !question.trim()) {
      return res.status(400).json({
        reply: "Please enter a question."
      });
    }

    const result = await ai.responses.create({
      model: "gpt-6.2-sol",
      instructions:
        "You are Jarvis, a helpful personal AI assistant. Answer clearly in the same language as the user.",
      input: question
    });

    res.json({
      reply: result.output_text || "I could not generate a response."
    });

  } catch (error) {
    console.error("JARVIS ERROR:", error);
    res.status(500).json({
      reply: "Jarvis Brain Error: " + error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Jarvis is running on port ${PORT}`);
});
