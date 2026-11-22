"use client";

import { useEffect, useState } from "react";

export function useIntroGate() {
  const [load, setLoad] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      if (root.classList.contains("intro-done")) {
        setLoad(true);
        setPlay(true);
        return;
      }
      if (root.classList.contains("intro-flight")) setLoad(true);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return { load, play };
}
