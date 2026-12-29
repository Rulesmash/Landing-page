"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteEffects() {
  const pathname = usePathname();
  const isSoftware = pathname === "/software" || pathname.startsWith("/software/");

  useEffect(() => {
    if (isSoftware) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onEnter = (event: Event) => {
      const target = (event.target as HTMLElement | null)?.closest?.(
        ".text-link, .footer-mail, .glare",
      );
      if (!target || target.querySelector(":scope > .glare-streak")) return;
      const streak = document.createElement("span");
      streak.className = "glare-streak";
      streak.setAttribute("aria-hidden", "true");
      target.appendChild(streak);
      requestAnimationFrame(() => streak.classList.add("is-on"));
    };
    const onLeave = (event: Event) => {
      const target = (event.target as HTMLElement | null)?.closest?.(
        ".text-link, .footer-mail, .glare",
      );
      target?.querySelector(":scope > .glare-streak")?.classList.remove("is-on");
    };

    document.addEventListener("pointerenter", onEnter, true);
    document.addEventListener("pointerleave", onLeave, true);
    return () => {
      document.removeEventListener("pointerenter", onEnter, true);
      document.removeEventListener("pointerleave", onLeave, true);
    };
  }, [isSoftware]);

  return null;
}
