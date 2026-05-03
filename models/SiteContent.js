import mongoose from "mongoose";

const SiteContentSchema = new mongoose.Schema({
  heroTitle: String,
  heroSubtitle: String,
  contactEmail: String,
  contactPhone: String,
}, { timestamps: true });

export default mongoose.models.SiteContent ||
  mongoose.model("SiteContent", SiteContentSchema);