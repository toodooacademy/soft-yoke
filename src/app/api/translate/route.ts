import { languages } from "@/config/languages";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 450);
  const to = url.searchParams.get("to") ?? "es";
  const allowed = languages.some((language) => language.code === to);
  if (!q || !allowed || to === "en") {
    return Response.json({ ok: false, text: null });
  }
  try {
    const endpoint = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(`en|${to}`)}`;
    const response = await fetch(endpoint, { cache: "no-store" });
    if (!response.ok) return Response.json({ ok: false, text: null });
    const data = await response.json();
    const text = String(data?.responseData?.translatedText ?? "");
    if (!text || /MYMEMORY WARNING|QUERY LENGTH/i.test(text)) {
      return Response.json({ ok: false, text: null });
    }
    return Response.json({ ok: true, text });
  } catch {
    return Response.json({ ok: false, text: null });
  }
}
