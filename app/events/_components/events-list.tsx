"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { TbLayoutGrid, TbList } from "react-icons/tb";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { EventCard } from "./event-card";
import { cn } from "@/lib/utils";
import { Event } from "@/types/event";


const DEMO_EVENT = {
  title: "Olimpiada Matematyczna – Etap Szkolny",
  category: "Konkurs" as const,
  day: 15,
  month: "MAR",
  location: "Sala 204",
  timeRange: "09:00 – 12:00",
  rating: 4,
  registeredCount: 23,
  closed: false,
};

interface EventsListProps {
  events: Event[]; 
  totalEvents: number;
  totalPages: number;
  currentPage: number; 
}

// Lista wydarzen wraz z przelacznikiem widoku (siatka/lista) i paginacja
const EventsList = ({
  events,
  totalEvents,
  totalPages,
  currentPage,
}: EventsListProps) => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Tworzenie adresu URL dla podanej strony
  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  
  const navigateToPage = (e: React.MouseEvent, pageNumber: number) => {
    e.preventDefault();
    router.push(createPageURL(pageNumber));
  };

  return (
    <main className="flex min-w-0 flex-1 flex-col gap-5">
      
      <div className="flex items-center justify-between gap-4">
        <h1 className="m-0 text-2xl leading-none font-bold text-slate-800">
          Wszystkie wydarzenia{" "}
          <span className="text-xl font-normal text-slate-400">
            ({totalEvents})
          </span>
        </h1>

        
        <div className="flex items-center gap-1">
          <button
            id="view-grid-btn"
            type="button"
            className={cn(
              "flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-none bg-transparent text-slate-400 transition-colors duration-150 hover:bg-slate-100 hover:text-[#3a7fc1]",
              viewMode === "grid" &&
                "bg-[#3a7fc1] text-white hover:bg-[#2c6097] hover:text-white",
            )}
            aria-label="Widok siatki"
            onClick={() => setViewMode("grid")}
          >
            <TbLayoutGrid className="h-4 w-4" />
          </button>
          <button
            id="view-list-btn"
            type="button"
            className={cn(
              "flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-none bg-transparent text-slate-400 transition-colors duration-150 hover:bg-slate-100 hover:text-[#3a7fc1]",
              viewMode === "list" &&
                "bg-[#3a7fc1] text-white hover:bg-[#2c6097] hover:text-white",
            )}
            aria-label="Widok listy"
            onClick={() => setViewMode("list")}
          >
            <TbList className="h-4 w-4" />
          </button>
        </div>
      </div>

      
      <div
        className={cn(
          viewMode === "grid"
            ? "grid grid-cols-3 gap-4"
            : "flex flex-col gap-3",
        )}
      >
        {events.length > 0 ? (
          events.map((event) => (
            
            
            <EventCard
              key={event.id}
              id={event.id}
              type={event.type}
              title={event.title}
              date={event.date}
              time={event.time ?? "Brak godziny"}
              location={event.location ?? "Brak miejsca"}
              participantCount={event.participant_count}
              avgRating={event.avg_rating}
              isRegistered={event.is_registered}
            />
          ))
        ) : (
          <div className="col-span-3 py-10 text-center text-slate-500">
            Brak wydarzeń do wyświetlenia.
          </div>
        )}
      </div>

      
      {totalPages > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            
            <PaginationItem>
              <PaginationPrevious
                href={createPageURL(currentPage - 1)}
                onClick={(e) => navigateToPage(e, currentPage - 1)}
                className={
                  currentPage <= 1
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                }
                text="Poprzednia"
              />
            </PaginationItem>

            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href={createPageURL(p)}
                  onClick={(e) => navigateToPage(e, p)}
                  isActive={p === currentPage}
                  className="cursor-pointer"
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}

            
            <PaginationItem>
              <PaginationNext
                href={createPageURL(currentPage + 1)}
                onClick={(e) => navigateToPage(e, currentPage + 1)}
                className={
                  currentPage >= totalPages
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                }
                text="Następna"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </main>
  );
};

export default EventsList;
