import { NextResponse } from "next/server";
import { z } from "zod";

import { getReadableS3Url } from "@/lib/s3";

const readUrlsSchema = z.object({
  values: z.array(z.string().trim().min(1)).max(100),
});

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  try {
    const parsed = readUrlsSchema.safeParse(await request.json());

    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid media read request.", 400);
    }

    const uniqueValues = Array.from(new Set(parsed.data.values));
    const entries = await Promise.all(
      uniqueValues.map(async (value) => [value, await getReadableS3Url(value)] as const),
    );

    return NextResponse.json({
      urls: Object.fromEntries(entries),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to resolve media URLs.";
    return jsonError(message, 500);
  }
}
