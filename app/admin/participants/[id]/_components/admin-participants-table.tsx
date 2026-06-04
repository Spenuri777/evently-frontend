"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Download,
  Trash2,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  EventDetailsMinimal,
  EventParticipant,
  deleteEventParticipant,
} from "@/lib/actions/admin.actions";
import { cn } from "@/lib/utils";

interface AdminParticipantsTableProps {
  event: EventDetailsMinimal;
  initialParticipants: EventParticipant[];
}

const formatDate = (isoString?: string) => {
  if (!isoString) return "-";
  const dateObj = new Date(isoString);
  if (isNaN(dateObj.getTime())) return isoString;
  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const year = dateObj.getFullYear();
  return `${day}.${month}.${year}`;
};

const getInitials = (name: string) => {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const getAvatarColorClass = (name: string) => {
  const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colors = [
    "bg-blue-100 text-blue-700 font-bold border-blue-200",
    "bg-purple-100 text-purple-700 font-bold border-purple-200",
    "bg-amber-100 text-amber-700 font-bold border-amber-200",
    "bg-slate-100 text-slate-700 font-bold border-slate-200",
    "bg-emerald-100 text-emerald-700 font-bold border-emerald-200",
  ];
  return colors[hash % colors.length];
};

export default function AdminParticipantsTable({
  event,
  initialParticipants,
}: AdminParticipantsTableProps) {
  const router = useRouter();
  const [participants, setParticipants] = useState<EventParticipant[]>(
    initialParticipants,
  );
  const [isPending, startTransition] = useTransition();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalParticipants = participants.length;
  const participantCount = totalParticipants;
  const remainingPlaces = Math.max(0, (event.participant_limit || 0) - participantCount);
  const registrationPercent =
    event.participant_limit > 0
      ? Math.round((participantCount / event.participant_limit) * 100)
      : 0;

  const totalPages = Math.ceil(totalParticipants / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalParticipants);
  const currentItems = participants.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleDeleteParticipant = async (userId: string, userName: string) => {
    startTransition(async () => {
      const res = await deleteEventParticipant(event.id, userId);
      if (res.status) {
        toast.success(res.message || "Pomyślnie usunięto uczestnika!", {
          style: {
            background: "#ecfdf3",
            color: "#008a2e",
            borderColor: "#c0fcd9",
          },
        });
        
        const updatedList = participants.filter((p) => p.user_id !== userId);
        setParticipants(updatedList);
        
        if (startIndex >= updatedList.length && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        }
        router.refresh();
      } else {
        toast.error(res.message || "Błąd przy usuwaniu uczestnika.", {
          style: {
            background: "#fff0f0",
            color: "#e50000",
            borderColor: "#ffe0e1",
          },
        });
      }
    });
  };

  const handleExportCSV = () => {
    if (participants.length === 0) {
      toast.error("Brak uczestników do wyeksportowania");
      return;
    }

    const headers = ["Imię i nazwisko", "Klasa", "Email", "Data zapisu"];
    const rows = participants.map((p) => [
      p.name,
      p.class || "-",
      p.email,
      formatDate(p.registered_at),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8,\uFEFF" +
      [
        headers.join(","),
        ...rows.map((e) => e.map((val) => `"${val}"`).join(",")),
      ].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `uczestnicy_${event.title.replace(/\s+/g, "_")}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Dane zostały pomyślnie wyeksportowane!", {
      style: {
        background: "#ecfdf3",
        color: "#008a2e",
        borderColor: "#c0fcd9",
      },
    });
  };

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Karta szczegolow wydarzenia */}
      <div className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-row justify-between items-end">
            <h2 className="text-[#005691] text-2xl font-bold tracking-tight">
              {event.title}
            </h2>
            <span className="text-slate-600 font-semibold text-sm">
              {participantCount} / {event.participant_limit || 0} uczestników
            </span>
          </div>

          <Progress
            value={registrationPercent}
            className="h-2.5 bg-slate-100"
          />

          <p className="text-slate-500 text-xs font-medium">
            {remainingPlaces > 0
              ? `Pozostało ${remainingPlaces} wolnych miejsc (${registrationPercent}% zapełnienia)`
              : `Brak wolnych miejsc (100% zapełnienia)`}
          </p>
        </div>
      </div>

      {/* Kontener tabeli uczestnikow */}
      <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="w-[80px] px-4 py-3.5 text-center font-semibold text-slate-500">
                  #
                </th>
                <th className="px-4 py-3.5 text-left font-semibold text-slate-500">
                  IMIĘ I NAZWISKO
                </th>
                <th className="w-[140px] px-4 py-3.5 text-left font-semibold text-slate-500">
                  KLASA
                </th>
                <th className="w-[200px] px-4 py-3.5 text-left font-semibold text-slate-500">
                  DATA ZAPISU
                </th>
                <th className="w-[80px] px-4 py-3.5 pr-6 text-right font-semibold text-slate-500">
                  AKCJE
                </th>
              </tr>
            </thead>
            <tbody className="divide-slate-150 divide-y">
              {currentItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-12 text-center font-medium text-slate-400"
                  >
                    Brak uczestników zapisanych na to wydarzenie.
                  </td>
                </tr>
              ) : (
                currentItems.map((participant, index) => {
                  const initials = getInitials(participant.name);
                  const colorClass = getAvatarColorClass(participant.name);
                  const serialNumber = startIndex + index + 1;

                  return (
                    <tr
                      key={participant.user_id}
                      className="transition-colors duration-150 hover:bg-slate-50/30"
                    >
                      <td className="px-4 py-4 text-center font-medium text-slate-400">
                        {serialNumber}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className={cn("h-9 w-9 border", colorClass)}>
                            <AvatarFallback className="bg-transparent text-current text-xs">
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800">
                              {participant.name}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {participant.email}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-semibold text-slate-700">
                        {participant.class || "-"}
                      </td>
                      <td className="px-4 py-4 font-medium text-slate-600">
                        {formatDate(participant.registered_at)}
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
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              align="end"
                              className="border-slate-200 bg-white"
                            >
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem
                                  disabled={isPending}
                                  className="flex cursor-pointer items-center gap-2 text-xs text-red-600 focus:bg-red-50 focus:text-red-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5 text-red-400" />
                                  Usuń z wydarzenia
                                </DropdownMenuItem>
                              </AlertDialogTrigger>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <AlertDialogContent className="border-slate-200 bg-white">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="font-semibold text-slate-900">
                                Czy na pewno chcesz usunąć tego uczestnika?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-slate-500">
                                Ta akcja jest całkowicie nieodwracalna. Spowoduje
                                to stałe usunięcie uczestnika{" "}
                                <span className="font-semibold text-slate-800">
                                  {participant.name}
                                </span>{" "}
                                z tego wydarzenia.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="h-8 rounded-lg border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50">
                                Anuluj
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  handleDeleteParticipant(
                                    participant.user_id,
                                    participant.name,
                                  )
                                }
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

        {/* Stopka karty z przyciskiem eksportu */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/70 px-6 py-4 sm:flex-row">
          <div className="text-xs font-medium text-slate-500">
            Wyświetlono {currentItems.length} z {totalParticipants} uczestników
          </div>

          <Button
            variant="outline"
            onClick={handleExportCSV}
            className="flex h-9 items-center gap-2 rounded-lg border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <Download className="h-4 w-4 text-slate-500" />
            Eksportuj CSV
          </Button>
        </div>
      </div>

      {/* Paginacja ponizej tabeli */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-2">
          {/* Poprzednia strona */}
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="h-9 w-9 rounded-lg border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-50"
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
                "h-9 w-9 rounded-lg text-xs font-semibold",
                currentPage === page
                  ? "bg-[#005691] text-white hover:bg-[#004677]"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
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
            className="h-9 w-9 rounded-lg border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-50"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
