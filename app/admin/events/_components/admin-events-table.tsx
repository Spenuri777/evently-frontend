"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Trash2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  getCategoryStyle,
  parseDateString,
} from "@/app/events/_components/event-card.helpers";
import { cn } from "@/lib/utils";
import { Event } from "@/types/event";
import { useTransition } from "react";
import { toast } from "sonner";
import { deleteEvent } from "@/lib/actions/events.actions";
import Link from "next/link";

interface AdminEventsTableProps {
  events: Event[];
  totalEvents: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

const MONTH_LABELS_PL: Record<number, string> = {
  0: "Sty",
  1: "Lut",
  2: "Mar",
  3: "Kwi",
  4: "Maj",
  5: "Cze",
  6: "Lip",
  7: "Sie",
  8: "Wrz",
  9: "Paź",
  10: "Lis",
  11: "Gru",
};

const formatTableDate = (dateStr?: string, timeStr?: string) => {
  if (!dateStr) return "-";
  const dateObj = new Date(dateStr);
  if (isNaN(dateObj.getTime())) return dateStr;

  const day = dateObj.getDate();
  const month = MONTH_LABELS_PL[dateObj.getMonth()] || "Bie";
  const year = dateObj.getFullYear();
  const timePart = timeStr ? `, ${timeStr.slice(0, 5)}` : "";

  return `${day.toString().padStart(2, "0")} ${month} ${year}${timePart}`;
};

export default function AdminEventsTable({
  events,
  totalEvents,
  totalPages,
  currentPage,
  limit,
}: AdminEventsTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const offset = (currentPage - 1) * limit;
  const startItem = totalEvents === 0 ? 0 : offset + 1;
  const endItem = Math.min(offset + limit, totalEvents);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    const params = new URLSearchParams(window.location.search);
    params.set("page", String(page));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleDelete = async (id: string) => {
    startTransition(async () => {
      const res = await deleteEvent(id);
      if (res.status) {
        toast.success(res.message, {
          style: {
            background: "#ecfdf3",
            color: "#008a2e",
            borderColor: "#c0fcd9",
          },
        });
        router.refresh();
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

  // Generowanie numerow stron
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              <th className="w-[80px] px-4 py-3.5 text-center font-semibold text-slate-500">
                #
              </th>
              <th className="px-4 py-3.5 text-left font-semibold text-slate-500">
                Tytuł
              </th>
              <th className="w-[140px] px-4 py-3.5 text-left font-semibold text-slate-500">
                Typ
              </th>
              <th className="w-[200px] px-4 py-3.5 text-left font-semibold text-slate-500">
                Data
              </th>
              <th className="w-[80px] px-4 py-3.5 pr-6 text-right font-semibold text-slate-500">
                Akcje
              </th>
            </tr>
          </thead>
          <tbody className="divide-slate-150 divide-y">
            {events.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-8 text-center font-medium text-slate-400"
                >
                  Brak wydarzeń spełniających kryteria.
                </td>
              </tr>
            ) : (
              events.map((event, index) => {
                const cat = getCategoryStyle(event.type);

                return (
                  <tr
                    key={event.id}
                    className="transition-colors duration-150 hover:bg-slate-50/30"
                  >
                    <td className="px-4 py-4 text-center font-medium text-slate-400">
                      {event.id.slice(0, 3)}...
                    </td>
                    <td className="px-4 py-4 font-bold text-slate-800">
                      {event.title}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={cn(
                          "inline-block rounded-full px-2.5 py-0.5 text-[10px] leading-relaxed font-bold tracking-wider whitespace-nowrap uppercase",
                          cat.bg,
                          cat.text,
                        )}
                      >
                        {cat.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-medium text-slate-600">
                      {formatTableDate(event.date, event.time)}
                    </td>
                    <td className="px-4 py-4 pr-6 text-right">
                      <AlertDialog>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              disabled={isPending}
                              className="h-8 w-8 rounded-full p-0 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="border-slate-200 bg-white"
                          >
                            <DropdownMenuItem
                              asChild
                              className="flex cursor-pointer items-center gap-2 text-xs text-slate-700 focus:bg-slate-50"
                            >
                              <Link href={`/admin/participants/${event.id}`}>
                                <Users className="h-3.5 w-3.5 text-slate-400" />
                                Uczestnicy
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              asChild
                              className="flex cursor-pointer items-center gap-2 text-xs text-slate-700 focus:bg-slate-50"
                            >
                              <Link href={`/admin/events/update/${event.id}`}>
                                <Edit2 className="h-3.5 w-3.5 text-slate-400" />
                                Edytuj
                              </Link>
                            </DropdownMenuItem>
                            <AlertDialogTrigger asChild>
                              <DropdownMenuItem
                                disabled={isPending}
                                className="flex cursor-pointer items-center gap-2 text-xs text-red-600 focus:bg-red-50 focus:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5 text-red-400" />
                                Usuń
                              </DropdownMenuItem>
                            </AlertDialogTrigger>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <AlertDialogContent className="border-slate-200 bg-white">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="font-semibold text-slate-900">
                              Czy na pewno chcesz usunąć to wydarzenie?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-slate-500">
                              Ta akcja jest całkowicie nieodwracalna. Spowoduje
                              to stałe usunięcie wydarzenia{" "}
                              <span className="font-semibold text-slate-800">
                                {event.title}
                              </span>
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="h-8 rounded-lg border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50">
                              Anuluj
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(event.id)}
                              className="h-8 rounded-lg bg-red-600 text-xs font-semibold text-white hover:bg-red-700"
                            >
                              Usuń
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Stopka tabeli */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row">
        <div className="text-xs font-medium text-slate-500">
          Pokazano {startItem} - {endItem} z {totalEvents}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            {/* Poprzednia strona */}
            <Button
              variant="outline"
              size="icon"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="h-7 w-7 rounded-lg border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Numery stron */}
            {getPageNumbers().map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="icon"
                onClick={() => handlePageChange(page)}
                className={cn(
                  "h-7 w-7 rounded-lg text-xs font-semibold",
                  currentPage === page
                    ? "bg-[#005691] text-white hover:bg-[#004677]"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50",
                )}
              >
                {page}
              </Button>
            ))}

            {/* Nastepna strona */}
            <Button
              variant="outline"
              size="icon"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="h-7 w-7 rounded-lg border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
