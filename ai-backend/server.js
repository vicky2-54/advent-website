// server.js — SDA AI backend
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 8085; // Change port if busy

app.use(cors());
app.use(bodyParser.json());

// Initialize OpenAI with key from .env
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Chat endpoint
app.post("/chat", async (req, res) => {
  try {
    const { message, studyTopic } = req.body;

    const prompt = `
You are an SDA study assistant. Answer the question using the Bible and writings of Ellen G. White.
Study topic: ${studyTopic || "General"}.
Question: ${message}
Answer directly, clearly, and kindly.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    });

    const aiAnswer = response.choices[0].message.content;
    res.json({ answer: aiAnswer });

  } catch (err) {
    console.error(err);
    res.status(500).json({ answer: "Sorry, something went wrong." });
  }
});

// Start server
app.listen(PORT, () => console.log(`SDA AI backend running on port ${PORT}`));
