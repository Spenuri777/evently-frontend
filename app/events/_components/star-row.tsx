"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRowProps {
  rating?: number;
}

// Renderowanie gwiazdek oceny (1-5) w zaleznosci od sredniej
export function StarRow({ rating }: StarRowProps) {
  if (rating === undefined || rating === null) return null;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(
            "w-3.5 h-3.5 transition-all duration-300",
            rating >= n
              ? "fill-amber-500 text-amber-500"
              : "fill-slate-200 text-slate-200",
          )}
        />
      ))}
    </div>
  );
}
