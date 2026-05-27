import "server-only";

import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const awsRegion = process.env.AWS_REGION;
const s3BucketName = process.env.S3_BUCKET_NAME;
const s3PublicBaseUrl = process.env.S3_PUBLIC_BASE_URL;

export const hasS3Config = Boolean(awsRegion && s3BucketName);

export function getS3BucketName() {
  if (!s3BucketName) {
    throw new Error("S3_BUCKET_NAME is not configured.");
  }

  return s3BucketName;
}

export function getS3PublicBaseUrl() {
  if (s3PublicBaseUrl) {
    return s3PublicBaseUrl.replace(/\/+$/, "");
  }

  if (!awsRegion || !s3BucketName) {
    throw new Error("S3_PUBLIC_BASE_URL or the AWS_REGION/S3_BUCKET_NAME pair must be configured.");
  }

  return `https://${s3BucketName}.s3.${awsRegion}.amazonaws.com`;
}

function getS3UrlHosts() {
  const hosts = new Set<string>();

  if (s3PublicBaseUrl) {
    try {
      hosts.add(new URL(s3PublicBaseUrl).host);
    } catch {
      // Ignore malformed public base URLs and fall back to derived hosts.
    }
  }

  if (awsRegion && s3BucketName) {
    hosts.add(`${s3BucketName}.s3.${awsRegion}.amazonaws.com`);
    hosts.add(`${s3BucketName}.s3.amazonaws.com`);
  }

  return hosts;
}

export function getS3ObjectKey(value: string) {
  const trimmed = value.trim();

  if (!trimmed || trimmed.startsWith("/")) {
    return null;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);

      if (!getS3UrlHosts().has(parsed.host)) {
        return null;
      }

      const key = decodeURIComponent(parsed.pathname.replace(/^\/+/, ""));
      return key || null;
    } catch {
      return null;
    }
  }

  return trimmed;
}

export async function getReadableS3Url(value: string, expiresIn = 60 * 60 * 12) {
  const key = getS3ObjectKey(value);

  if (!key || !hasS3Config) {
    return value;
  }

  return getSignedUrl(
    getS3Client(),
    new GetObjectCommand({
      Bucket: getS3BucketName(),
      Key: key,
    }),
    { expiresIn },
  );
}

let s3Client: S3Client | null = null;

export function getS3Client() {
  if (!awsRegion) {
    throw new Error("AWS_REGION is not configured.");
  }

  if (!s3Client) {
    s3Client = new S3Client({
      region: awsRegion,
    });
  }

  return s3Client;
}
