// routes/homeRoutes.js
import express from "express";
import Home from "../models/Home.js";

const router = express.Router();

// ✅ GET home content
router.get("/", async (req, res) => {
  try {
    const homeData = await Home.findOne();
    res.json(homeData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ POST new home content
router.post("/", async (req, res) => {
  try {
    const newHome = new Home(req.body);
    await newHome.save();
    res.status(201).json(newHome);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
