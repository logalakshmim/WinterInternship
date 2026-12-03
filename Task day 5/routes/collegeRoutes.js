import express from "express";
import College from "../models/College.js";
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
    try {
        const data = await College.create(req.body);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ ALL
router.get("/", async (req, res) => {
    try {
        const data = await College.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ ONE
router.get("/one", async (req, res) => {
    try {
        const data = await College.findOne({
            email: req.query.email
        });

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;