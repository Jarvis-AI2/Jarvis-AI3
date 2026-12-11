
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());
app.use(express.static("."));

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const question = req.body.message;

    if (!question) {
      return res.status(400).json({ error: "Question required" });
    }

    const result = await ai.responses.create({
      model: "gpt-6.2-sol",
      instructions: "You are Jarvis, a smart, helpful personal AI assistant. Answer clearly in the user's language. Explain trading risks and never guarantee profits.",
      input: question
    });

    res.json({ reply: result.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Jarvis brain error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Jarvis is running"));
