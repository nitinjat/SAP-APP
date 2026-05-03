import { connectDB } from "@/lib/db";
import Section from "@/models/Section";

export async function PUT(req, context) {
  await connectDB();

  const { id } = await context.params; // ✅ FIX
  const body = await req.json();

  const updated = await Section.findByIdAndUpdate(
    id,
    { content: body },
    { new: true }
  );

  return Response.json(updated);
}

// ✅ ADD THIS
export async function DELETE(req, context) {
  await connectDB();

  const { id } = await context.params; // ✅ FIX HERE

  await Section.findByIdAndDelete(id);

  return Response.json({ success: true });
}