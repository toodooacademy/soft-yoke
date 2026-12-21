import { suggestAliases } from "@/lib/alias";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET() {
  const aliases = await suggestAliases(6);
  return json({ aliases });
}
