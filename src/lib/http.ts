import { NextResponse } from "next/server";

const headers = {
  "Cache-Control": "private, no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
};

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers });
}

export function options() {
  return new NextResponse(null, { status: 204, headers });
}

export async function readJson(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function text(value: unknown, max = 500) {
  return String(value ?? "").trim().slice(0, max);
}
