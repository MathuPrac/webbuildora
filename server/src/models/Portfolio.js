import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    title:     { type: String, required: true, trim: true },
    client:    { type: String, required: true },
    category:  { type: String, required: true },
    tags:      [{ type: String }],
    image:     { type: String },
    year:      { type: String },
    summary:   { type: String },
    url:       { type: String },
    featured:  { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", portfolioSchema);
