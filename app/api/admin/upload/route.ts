import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isPrismaKnownError, prisma } from "@/lib/prisma";

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB (safe under Vercel 4.5 MB limit)

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

async function ensureMediaTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "MediaAsset" (
      "id" TEXT NOT NULL,
      "mimeType" TEXT NOT NULL,
      "data" BYTEA NOT NULL,
      "size" INTEGER NOT NULL,
      "filename" TEXT NOT NULL DEFAULT '',
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
    );
  `);
}

export async function POST(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || !allowedMimeTypes.has(file.type) || file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "Upload a JPG, PNG, WebP or AVIF image under 4 MB." },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const validSignature =
    (file.type === "image/jpeg" && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) ||
    (file.type === "image/png" &&
      bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) ||
    (file.type === "image/webp" &&
      bytes.toString("ascii", 0, 4) === "RIFF" &&
      bytes.toString("ascii", 8, 12) === "WEBP") ||
    (file.type === "image/avif" &&
      bytes.toString("ascii", 4, 8) === "ftyp" &&
      ["avif", "avis"].includes(bytes.toString("ascii", 8, 12)));

  if (!validSignature) {
    return NextResponse.json(
      { error: "The uploaded file does not match its image type." },
      { status: 400 },
    );
  }

  const payload = {
    mimeType: file.type,
    data: bytes,
    size: bytes.length,
    filename: file.name.slice(0, 120),
  };

  try {
    const asset = await prisma.mediaAsset.create({ data: payload });
    return NextResponse.json({ url: `/api/media/${asset.id}` });
  } catch (error) {
    if (isPrismaKnownError(error, "P2021")) {
      try {
        await ensureMediaTable();
        const asset = await prisma.mediaAsset.create({ data: payload });
        return NextResponse.json({ url: `/api/media/${asset.id}` });
      } catch (retryError) {
        console.error("Could not create MediaAsset table or save image.", retryError);
      }
    }
    console.error("Could not store uploaded image in database.", error);
    return NextResponse.json(
      { error: "Could not save uploaded image. Check the database connection." },
      { status: 500 },
    );
  }
}
