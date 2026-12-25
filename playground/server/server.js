
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3001;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { history } = req.body;

    if (
      !Array.isArray(history) ||
      history.length === 0 ||
      !history.every(
        (item) =>
          ["user", "model"].includes(item.role) &&
          typeof item.text === "string"
      )
    ) {
      return res.status(400).json({
        error: "Valid conversation history is required",
      });
    }

    const contents = history.map((item) => ({
      role: item.role,
      parts: [{ text: item.text }],
    }));

    const stream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",
      contents,
    });

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Transfer-Encoding", "chunked");

    for await (const chunk of stream) {
      if (chunk.text) {
        res.write(chunk.text);
      }
    }

    res.end();
  } catch (error) {
    console.error("Gemini streaming error:", error.message);

    if (!res.headersSent) {
      res.status(500).json({ error: "AI streaming failed" });
    } else {
      res.end();
    }
  }
});

app.listen(PORT, () => {
  console.log(`Streaming AI server running at http://localhost:${PORT}`);
});
