import { connectDB } from "@/lib/db";
import Post from "@/models/Post";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const filter = category ? { category } : {};

  const posts = await Post.find(filter).sort({ createdAt: -1 });

  return Response.json(posts);
}

export async function POST(req) {
  await connectDB();

  const body = await req.json();

  const post = await Post.create({
    title: body.title,
    content: body.content,
    image: body.image,
    category: body.category || "blog"
  });

  return Response.json(post);
}