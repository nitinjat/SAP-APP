import mongoose from "mongoose";

export async function connectDB() {
  if (mongoose.connections[0].readyState) return;

  // await mongoose.connect("mongodb://127.0.0.1:27017/spa-blog");
  await mongoose.connect("mongodb+srv://digitechnj:6eIVMsHWQUCCXBfP@cluster0.dbzzn.mongodb.net/spa-blog?appName=Cluster0");
  // MONGODB_URI=mongodb+srv://digitechnj:6eIVMsHWQUCCXBfP@cluster0.dbzzn.mongodb.net/dream11_admin?appName=Cluster0
   console.log("✅ MongoDB Connected");
}