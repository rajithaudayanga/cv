import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getS3BucketName, getS3Client, getS3PublicBaseUrl, hasS3Config } from "@/lib/s3";

function sanitizeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/-+/g, "-");
}

function createStoragePath(name: string) {
  return `cv-media/${Date.now()}-${randomUUID()}-${sanitizeFileName(name)}`;
}

function createMediaAsset(path: string, name: string, contentType: string, size: number) {
  return {
    id: `${Date.now()}-${sanitizeFileName(name)}`,
    name,
    url: `${getS3PublicBaseUrl()}/${path}`,
    path,
    contentType,
    size,
    createdAt: new Date().toISOString(),
  };
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

const presignSchema = z.object({
  fileName: z.string().trim().min(1, "A file name is required."),
  contentType: z.string().trim().min(1).default("application/octet-stream"),
  size: z.number().int().nonnegative().default(0),
});

const deleteSchema = z.object({
  path: z.string().trim().min(1, "A media path is required."),
});

export async function POST(request: Request) {
  if (!hasS3Config) {
    return jsonError("S3 configuration is missing.", 500);
  }

  try {
    const requestType = request.headers.get("content-type") ?? "";

    if (requestType.includes("application/json")) {
      const parsed = presignSchema.safeParse(await request.json());

      if (!parsed.success) {
        return jsonError(parsed.error.issues[0]?.message ?? "Invalid upload request.", 400);
      }

      const { fileName, contentType, size } = parsed.data;
      const path = createStoragePath(fileName);
      const command = new PutObjectCommand({
        Bucket: getS3BucketName(),
        Key: path,
        ContentType: contentType,
      });

      const uploadUrl = await getSignedUrl(getS3Client(), command, {
        expiresIn: 300,
      });

      return NextResponse.json({
        uploadUrl,
        method: "PUT",
        headers: {
          "Content-Type": contentType,
        },
        asset: createMediaAsset(path, fileName, contentType, size),
      });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return jsonError("A file upload is required.", 400);
    }

    const path = createStoragePath(file.name);
    const contentType = file.type || "application/octet-stream";

    await getS3Client().send(
      new PutObjectCommand({
        Bucket: getS3BucketName(),
        Key: path,
        Body: Buffer.from(await file.arrayBuffer()),
        ContentType: contentType,
      }),
    );

    return NextResponse.json(createMediaAsset(path, file.name, contentType, file.size));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to upload media.";
    return jsonError(message, 500);
  }
}

export async function DELETE(request: Request) {
  if (!hasS3Config) {
    return jsonError("S3 configuration is missing.", 500);
  }

  try {
    const parsed = deleteSchema.safeParse(await request.json());

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid delete request.", 400);
    }

    await getS3Client().send(
      new DeleteObjectCommand({
        Bucket: getS3BucketName(),
        Key: parsed.data.path,
      }),
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete media.";
    return jsonError(message, 500);
  }
}
