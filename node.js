
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// OpenAI client connection
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Test route
app.get("/", (req, res) => {
    res.send("Cricket Aspirants Backend is Running!");
});

// Chat API
app.post("/api/chat", async (req, res) => {

    try {
        const question = req.body.question;

        // Validate user question
        if (!question || question.trim() === "") {
            return res.status(400).json({
                message: "Please enter a question"
            });
        }

        // Send question to OpenAI
        const response = await client.responses.create({
            model: "gpt-5.4-mini",

            instructions:
                "You are Cricket Aspirants AI Assistant. " +
                "Answer cricket-related questions clearly and accurately. " +
                "Explain cricket rules, players, teams and tournaments. " +
                "For non-cricket questions, politely guide the user back to cricket.",

            input: question
        });

        // Get AI-generated answer
        const answer = response.output_text;

        // Send answer to React frontend
        res.json({
            answer: answer
        });

    } catch (error) {

        console.error("LLM Error:", error.message);

        res.status(500).json({
            message: "Unable to generate AI response"
        });
    }
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
