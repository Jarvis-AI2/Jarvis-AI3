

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

    if (!question) {
      return res.status(400).json({ error: "Question required" });
    }

    const result = await ai.responses.create({
      model: "gpt-6.2-sol",
      instructions: "You are Jarvis, a helpful and intelligent personal assistant. Answer clearly in the user's language.",
      input: question
    });

    res.json({ reply: result.output_text });
  } catch (error) {
    console.error("AI error:", error.message);
    res.status(500).json({ error: "Jarvis Brain error" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  app.listen(PORT, "0.0.0.0", () => {
});

