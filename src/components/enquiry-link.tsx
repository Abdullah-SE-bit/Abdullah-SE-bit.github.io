"use client";

import { ArrowUpRight } from "lucide-react";

export function EnquiryLink({ topic }: { topic: string }) {
  return (
    <a className="text-link" href="#contact" onClick={() => {
      window.dispatchEvent(new CustomEvent("portfolio:topic", { detail: topic }));
    }}>
      Discuss this <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
