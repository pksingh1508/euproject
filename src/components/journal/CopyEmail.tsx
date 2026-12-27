"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { CONTACT_EMAIL } from "@/constants/site";

export function CopyEmail() {
  const [status, set] = useState("Copy email");
  return (
    <button
      className="copyEmail"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          set("Email copied");
        } catch {
          set("Select the address to copy");
        }
      }}
    >
      {status === "Email copied" ? <Check /> : <Copy />}
      {status}
    </button>
  );
}
