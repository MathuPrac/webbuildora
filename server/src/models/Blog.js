import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title:     { type: String, required: true, trim: true },
    slug:      { type: String, required: true, unique: true, lowercase: true },
    excerpt:   { type: String, required: true, maxlength: 300 },
    content:   { type: String, required: true },
    category:  { type: String, required: true },
    tags:      [{ type: String }],
    image:     { type: String },
    author:    { type: String, default: "WebBuildora Team" },
    published: { type: Boolean, default: false },
    date:      { type: String },
    read:      { type: String },
  },
  { timestamps: true }
);

blogSchema.index({ slug: 1 });
blogSchema.index({ category: 1, published: 1 });

export default mongoose.model("Blog", blogSchema);
