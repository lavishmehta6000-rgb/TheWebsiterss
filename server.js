require("dotenv").config();

const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = 3000;

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.use(express.json());
app.use(express.static(__dirname));

app.post("/api/generate", async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || !prompt.trim()) {
            return res.status(400).json({
                error: "Please enter a website description."
            });
        }

        const response = await ai.models.generateContent({
           model: "gemini-3.5-flash-lite",
            contents: `Create a complete, beautiful, responsive website using HTML and CSS based on this request: ${prompt}

Return only complete HTML code. Include CSS inside a style tag. Do not use Markdown code fences.`
        });

        res.json({
            html: response.text
        });

    } catch (error) {
        console.error("AI Error:", error);

        res.status(500).json({
            error: "Website generation failed. Please try again."
        });
    }
});

app.listen(PORT, () => {
    console.log(`TheWebsiterss is running at http://localhost:${PORT}`);
});