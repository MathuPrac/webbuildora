import { Router } from "express";
import Portfolio from "../models/Portfolio.js";
import { protect } from "../middleware/auth.js";

const router = Router();

// GET /api/portfolio — filterable by category
router.get("/", async (req, res) => {
  try {
    const category = req.query.category;
    const filter = {};
    if (category && category !== "All") filter.category = category;

    const projects = await Portfolio.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, projects });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch projects." });
  }
});

// POST /api/portfolio — create (admin only)
router.post("/", protect, async (req, res) => {
  try {
    const project = await Portfolio.create(req.body);
    res.status(201).json({ success: true, project });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/portfolio/:id — update (admin only)
router.put("/:id", protect, async (req, res) => {
  try {
    const project = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: "Project not found." });
    res.json({ success: true, project });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/portfolio/:id — delete (admin only)
router.delete("/:id", protect, async (req, res) => {
  try {
    await Portfolio.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Project deleted." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to delete project." });
  }
});

export default router;
