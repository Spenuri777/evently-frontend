"use client";

import { Button } from "@/components/ui/button";
import { registerForEvent } from "@/lib/actions/events.actions";
import { cn } from "@/lib/utils";
import { Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { getCategoryStyle, parseDateString } from "./event-card.helpers";
import { EventType } from "./event-card.types";
import { StarRow } from "./star-row";

// Karta pojedynczego wydarzenia na liscie
export function EventCard({
  id,
  type,
  title,
  date,
  time,
  location,
  participantCount,
  avgRating,
  isRegistered,
}: {
  id: string;
  type: EventType;
  title: string;
  date: string;
  time: string;
  location: string;
  participantCount: number;
  avgRating: number;
  isRegistered?: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  // Ustalenie kategorii i formatowanie daty
  const resolvedCategory = type || "Wydarzenie";
  const cat = getCategoryStyle(resolvedCategory);
  const dateObj = parseDateString(date);
  const isPast = date ? new Date(date) < new Date() : false;

  // Obsluga szybkiego zapisu z poziomu karty
  const handleRegistration = async () => {
    startTransition(async () => {
      const res = await registerForEvent(id);
      if (res.status) {
        toast.success(res.message, {
          style: {
            background: "#ecfdf3",
            color: "#008a2e",
            borderColor: "#c0fcd9",
          },
        });
      } else {
        toast.error(res.message, {
          style: {
            background: "#fff0f0",
            color: "#e50000",
            borderColor: "#ffe0e1",
          },
        });
      }
    });
  };

  return (
    <div
      className={`group relative flex min-w-0 flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.07)] transition-all duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.09)] ${isPast ? "opacity-60" : ""}`}
    >
      
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "inline-block rounded-full px-2.5 py-0.5 text-[10.5px] leading-relaxed font-bold tracking-wider whitespace-nowrap",
            cat.bg,
            cat.text,
          )}
        >
          {cat.label}
        </span>
        <div className="flex shrink-0 flex-col items-end leading-none">
          <span className="text-[22px] leading-none font-bold text-slate-800">
            {dateObj.day}
          </span>
          <span className="mt-0.5 text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
            {dateObj.month}
          </span>
        </div>
      </div>

      
      <h3 className="m-0 line-clamp-3 text-[15px] leading-[1.35] font-bold text-slate-800 transition-colors duration-200 group-hover:text-[#3a7fc1]">
        {title}
      </h3>

      
      <div className="mt-auto flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate text-[13px] text-slate-600">
            {location}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate text-[13px] text-slate-600">
            {time.slice(0, 5)}
          </span>
        </div>
      </div>

      
      <div className="mt-1 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <StarRow rating={avgRating ?? 0} />
        <span className="text-xs font-medium whitespace-nowrap text-slate-500">
          {participantCount ?? 0} zapisanych
        </span>
      </div>

      
      <div className="mt-1 flex gap-2">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-8 flex-1 border-slate-200 bg-transparent text-[13px] text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
        >
          <Link href={`/events/${id}`}>Szczegóły</Link>
        </Button>
        {!isPast &&
          (isRegistered ? (
            <Button
              disabled
              size="sm"
              className="h-8 flex-1 cursor-not-allowed border border-emerald-200 bg-emerald-50 text-[13px] text-emerald-600 disabled:opacity-100"
            >
              Zapisano
            </Button>
          ) : (
            <Button
              onClick={() => handleRegistration()}
              disabled={isPending}
              size="sm"
              className="h-8 flex-1 bg-[#3a7fc1] text-[13px] text-white transition-colors hover:bg-[#2c6097]"
            >
              {isPending ? "Zapisywanie..." : "Zapisz się"}
            </Button>
          ))}
      </div>
    </div>
  );
}
