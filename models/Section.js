import mongoose from "mongoose";

const SectionSchema = new mongoose.Schema({
  type: String,   // hero, services, testimonials
  order: Number,
  content: Object,
  category: String 
}, { timestamps: true });

export default mongoose.models.Section ||
  mongoose.model("Section", SectionSchema);