"use client";

import { useState } from "react";
import { deleteAccount } from "@/actions/auth";

export function DeleteAccount() {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="text-left text-[15px] text-[#8E3B3B]">
        Delete my account
      </button>
    );
  }
  return (
    <form action={deleteAccount} className="grid gap-3 rounded-[16px] bg-[#F4F1EA] p-3">
      <p className="text-[15px] leading-snug text-[#1C1C1E]">
        This permanently deletes your account, your sessions, your notes, your replies, and the rest of your personal data. You will be signed out. It cannot be undone.
      </p>
      <input type="hidden" name="confirm" value="delete" />
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="h-11 rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">
          Delete permanently
        </button>
        <button type="button" onClick={() => setOpen(false)} className="h-11 rounded-full bg-white px-4 text-[15px] text-[#2C4A7A]">
          Keep my account
        </button>
      </div>
    </form>
  );
}
