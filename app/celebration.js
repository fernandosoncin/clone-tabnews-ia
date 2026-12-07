"use client";

import { useEffect, useState } from "react";

export default function Celebration() {
  const [Confetti, setConfetti] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;

    import("react-confetti")
      .then(({ default: Confetti }) => {
        if (!cancelled) {
          setConfetti(() => Confetti);
        }
      })
      .catch(() => {
        // A animação é opcional se o módulo não carregar.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return Confetti ? (
    <Confetti
      recycle={false}
      aria-hidden="true"
      style={{ position: "fixed", pointerEvents: "none" }}
      onConfettiComplete={() => setConfetti(null)}
    />
  ) : null;
}
