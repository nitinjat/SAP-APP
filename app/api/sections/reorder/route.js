import { connectDB } from "@/lib/db";
import Section from "@/models/Section";

export async function POST(req) {
  await connectDB();
  const items = await req.json();

  for (let i = 0; i < items.length; i++) {
    await Section.findByIdAndUpdate(items[i]._id, {
      order: i
    });
  }

  return Response.json({ success: true });
}