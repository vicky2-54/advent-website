// ~/ai-backend/server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";

const app = express();
const PORT = 8085;

app.use(cors());
app.use(bodyParser.json());

// ===== Two API Keys =====
const openaiPrimary = new OpenAI({
  apiKey: "sk-gcp-nwd0o21skng23Gn31lxc8d9nwb1sl1Mn2dk2Q" // Bible + EGW
});

const openaiSecondary = new OpenAI({
  apiKey: "sk-bu1OapexVs4MNGnhtuIDzVlZoGDTZp1G8yd9ifUdINuZ7EnO" // Adventist pioneers
});

app.post("/chat", async (req, res) => {
  try {
    const { message, studyTopic } = req.body;
    if (!message) return res.json({ answer: "Please type a question." });

    const promptPrimary = `
You are an SDA study assistant focused on Bible and EGW writings.
Study Topic: ${studyTopic || "General"}
Question: ${message}
`;

    const promptSecondary = `
You are an SDA study assistant focused on Adventist pioneers writings and teachings.
Study Topic: ${studyTopic || "General"}
Question: ${message}
`;

    // Call both APIs in parallel
    const [respPrimary, respSecondary] = await Promise.all([
      openaiPrimary.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: promptPrimary }],
        temperature: 0.7
      }),
      openaiSecondary.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: promptSecondary }],
        temperature: 0.7
      })
    ]);

    // Combine answers
    const answerPrimary = respPrimary.choices[0].message.content;
    const answerSecondary = respSecondary.choices[0].message.content;

    const combinedAnswer = `${answerPrimary}\n\nAdditional from Adventist pioneers:\n${answerSecondary}`;

    res.json({ answer: combinedAnswer });

  } catch (err) {
    console.error(err);
    res.status(500).json({ answer: "❌ SDA AI error." });
  }
});

app.listen(PORT, () => console.log(`SDA AI backend running on port ${PORT}`));
