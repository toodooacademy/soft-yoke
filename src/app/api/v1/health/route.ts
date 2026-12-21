import { appConfig } from "@/config/app";
import { prisma } from "@/lib/db";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET() {
  await prisma.$queryRaw`SELECT 1`;
  return json({ ok: true, name: appConfig.name });
}
