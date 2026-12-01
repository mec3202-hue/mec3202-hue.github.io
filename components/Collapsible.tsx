"use client";

import { useId, useState, type ReactNode } from "react";

export default function Collapsible({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="collapsible">
      <button
        type="button"
        className="collapsible-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="collapsible-arrow" aria-hidden="true">{open ? "▼" : "▶"}</span>
        {title}
        <span className="collapsible-hint">{open ? "Click to collapse" : "Click to expand"}</span>
      </button>
      <div id={panelId} className="collapsible-panel" hidden={!open}>
        {open && children}
      </div>
    </div>
  );
}
