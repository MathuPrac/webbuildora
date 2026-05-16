import { Router } from "express";
import Blog from "../models/Blog.js";
import { protect } from "../middleware/auth.js";

const router = Router();

// GET /api/blog — paginated, filterable by category
router.get("/", async (req, res) => {
  try {
    const page     = Math.max(1, parseInt(req.query.page)  || 1);
    const limit    = Math.min(20, parseInt(req.query.limit) || 9);
    const skip     = (page - 1) * limit;
    const category = req.query.category;

    const filter = { published: true };
    if (category && category !== "All") filter.category = category;

    const [posts, total] = await Promise.all([
      Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).select("-content"),
      Blog.countDocuments(filter),
    ]);

    res.json({
      success: true,
      posts,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error("Blog list error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch posts." });
  }
});

// GET /api/blog/:slug — single post
router.get("/:slug", async (req, res) => {
  try {
    const post = await Blog.findOne({ slug: req.params.slug, published: true });
    if (!post) return res.status(404).json({ success: false, message: "Post not found." });
    res.json({ success: true, post });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch post." });
  }
});

// POST /api/blog — create (admin only)
router.post("/", protect, async (req, res) => {
  try {
    const post = await Blog.create(req.body);
    res.status(201).json({ success: true, post });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/blog/:id — update (admin only)
router.put("/:id", protect, async (req, res) => {
  try {
    const post = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ success: false, message: "Post not found." });
    res.json({ success: true, post });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/blog/:id — delete (admin only)
router.delete("/:id", protect, async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Post deleted." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to delete post." });
  }
});

export default router;
