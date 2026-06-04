import { getEventParticipants } from "@/lib/actions/admin.actions";

import Link from "next/link";
import { TbChevronLeft } from "react-icons/tb";
import AdminParticipantsTable from "./_components/admin-participants-table";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Podstrona listy uczestnikow wydarzenia
export default async function ParticipantsPage(props: PageProps) {
  const { id } = await props.params;
  
  // Pobieranie listy zapisanych uczestnikow
  const data = await getEventParticipants(id);

  if (!data) {
    return (
      <div className="flex w-full flex-col gap-8 p-10 pt-6">
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
          <span className="text-lg font-bold text-slate-800">
            Nie znaleziono wydarzenia
          </span>
          <span className="max-w-xs text-sm text-slate-500">
            Wydarzenie o podanym identyfikatorze nie istnieje lub nie masz
            uprawnień do jego wyświetlenia.
          </span>
          <Link
            href="/admin/events"
            className="flex items-center gap-2 rounded-lg bg-[#005691] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#004677]"
          >
            <TbChevronLeft className="h-4 w-4" />
            Wróć do listy wydarzeń
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-8 p-10 pt-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Uczestnicy wydarzenia
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-400">
            Zarządzaj zapisanymi osobami na to wydarzenie
          </p>
        </div>
        <Link
          href="/admin/events"
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50"
        >
          <TbChevronLeft className="h-4 w-4" />
          Powrót do listy
        </Link>
      </div>

      <AdminParticipantsTable
        event={data.event}
        initialParticipants={data.participants}
      />
    </div>
  );
}
