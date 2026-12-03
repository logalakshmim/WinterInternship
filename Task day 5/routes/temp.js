import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();

router.get("/test", (req, res) => {
    res.send("AI ROUTES WORKING SUCCESSFULLY");
});

router.post("/summarize", async (req, res) => {
    try {
        const { task } = req.body;

        if (!task) {
            return res.status(400).json({ message: "Task is required" });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Summarize this task in 50 words or less: ${task}`,
        });

        res.json({
            summary: response.text,
        });
    } catch (error) {
        console.error("AI summarization error:", error);
        res.status(502).json({ message: "AI summarization service is unavailable" });
    }
});

export default router;