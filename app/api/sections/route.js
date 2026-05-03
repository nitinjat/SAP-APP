import { connectDB } from "@/lib/db";
import Section from "@/models/Section";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const filter = category ? { category } : {};

  const sections = await Section.find(filter).sort("order");

  return Response.json(sections);
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();

  // ✅ REORDER
  if (Array.isArray(body)) {
    for (let i = 0; i < body.length; i++) {
      await Section.findByIdAndUpdate(body[i]._id, {
        order: i
      });
    }
    return Response.json({ success: true });
  }

  // ✅ CREATE NEW SECTION
  const section = await Section.create(body);
  return Response.json(section);
}
