"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleClosed = () => setOpen(false);
    window.addEventListener("sidebar-closed", handleClosed);
    return () => window.removeEventListener("sidebar-closed", handleClosed);
  }, []);

  return (
    <button
      type="button"
      aria-label={open ? "मेन्यू बंद करें" : "मेन्यू खोलें"}
      aria-expanded={open}
      onClick={() => {
        const nextState = !open;
        setOpen(nextState);
        window.dispatchEvent(new CustomEvent("toggle-sidebar", { detail: { open: nextState } }));
      }}
      className="group flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 bg-midnight/30 text-bone backdrop-blur-md transition-colors duration-300 hover:border-highway/60 hover:bg-highway/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highway"
    >
      {open ? (
        <X className="h-4 w-4 transition-transform duration-300" strokeWidth={1.75} />
      ) : (
        <Menu className="h-4 w-4 transition-transform duration-300" strokeWidth={1.75} />
      )}
    </button>
  );
}
