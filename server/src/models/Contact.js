import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true, maxlength: 120 },
    email:   { type: String, required: true, trim: true, lowercase: true, match: /^\S+@\S+\.\S+$/ },
    message: { type: String, required: true, maxlength: 2000 },
    read:    { type: Boolean, default: false },
    ip:      { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
