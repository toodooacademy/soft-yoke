"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";

export function quietToast(message: string) {
  toast(message, {
    icon: <Check size={16} strokeWidth={2.6} color="#2C4A7A" />,
    duration: 2600,
  });
}

export function QuietToast({ message }: { message?: string | null }) {
  useEffect(() => {
    if (!message) return;
    quietToast(message);
    const url = new URL(window.location.href);
    url.searchParams.delete("saved");
    url.searchParams.delete("welcome");
    const next = `${url.pathname}${url.search}`;
    window.history.replaceState(null, "", next);
  }, [message]);
  return null;
}
