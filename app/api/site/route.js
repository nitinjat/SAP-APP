import { connectDB } from "@/lib/db";
import SiteContent from "@/models/SiteContent";

export async function GET() {
  await connectDB();
  const data = await SiteContent.findOne();
  return Response.json(data);
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();

  let content = await SiteContent.findOne();

  if (content) {
    content = await SiteContent.findByIdAndUpdate(
      content._id,
      body,
      { new: true }
    );
  } else {
    content = await SiteContent.create(body);
  }

  return Response.json(content);
}