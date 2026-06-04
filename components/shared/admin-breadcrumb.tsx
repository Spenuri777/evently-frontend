"use client";

import { usePathname } from "next/navigation";
import React from "react";

// Slownik tlumaczen segmentow adresu URL na jezyk polski
const translations: Record<string, string> = {
  admin: "Panel administratora",
  dashboard: "Panel główny",
  events: "Wydarzenia",
  new: "Dodaj nowe",
  participants: "Uczestnicy",
  list: "Lista",
  edit: "Edycja",
  settings: "Ustawienia",
};

// Komponent dynamicznych okruszkow chleba (Breadcrumbs)
export default function AdminBreadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  
  const breadcrumbs = [{ label: "Evently", href: "/" }];

  segments.forEach((segment, index) => {
    
    if (segment === "admin") return;

    const rawLabel = translations[segment] || segment;
    const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);

    breadcrumbs.push({
      label,
      href: "/" + segments.slice(0, index + 1).join("/"),
    });
  });

  return (
    <div className="flex items-center space-x-2 text-sm font-medium">
      {breadcrumbs.map((crumb, idx) => (
        <React.Fragment key={crumb.label}>
          {idx > 0 && <span className="font-normal text-slate-300">&gt;</span>}
          <span
            className={
              idx === breadcrumbs.length - 1
                ? "text-slate-800"
                : "text-slate-400"
            }
          >
            {crumb.label}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}
