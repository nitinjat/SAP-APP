import { connectDB } from "@/lib/db";
import Post from "@/models/Post";

export async function GET(req, { params }) {
  await connectDB();

  const post = await Post.findById(params.id);

  return Response.json(post);
}

export async function PUT(req, { params }) {
  await connectDB();

  const body = await req.json();

  const updated = await Post.findByIdAndUpdate(
    params.id,
    {
      title: body.title,
      content: body.content,
      image: body.image,
      category: body.category
    },
    { new: true }
  );

  return Response.json(updated);
}

export async function DELETE(req, { params }) {
  await connectDB();

  await Post.findByIdAndDelete(params.id);

  return Response.json({ success: true });
}