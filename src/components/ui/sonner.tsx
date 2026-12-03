"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      theme="light"
      position="top-center"
      offset={16}
      toastOptions={{
        duration: 2600,
        className: "quiet-toast",
      }}
    />
  );
}
