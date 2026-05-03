import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  const data = await req.formData();
  const file = data.get("file");

  if (!file) {
    return Response.json({ error: "No file" });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // ✅ prevent overwrite
  const fileName = Date.now() + "-" + file.name;

  const filePath = path.join(
    process.cwd(),
    "public/uploads",
    fileName
  );

  await writeFile(filePath, buffer);

  return Response.json({
    url: `/uploads/${fileName}`
  });
}