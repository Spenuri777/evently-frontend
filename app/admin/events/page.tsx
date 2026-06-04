import { eventsService } from "@/lib/services/events.service";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import AdminEventsTable from "./_components/admin-events-table";
import AdminEventsFilter from "./_components/admin-events-filter";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    type?: string;
    dateFrom?: string;
    dateTo?: string;
  }>;
}

export default async function AdminEventsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const limit = 8;
  const offset = (currentPage - 1) * limit;

  const response = await eventsService.getAll({
    limit,
    offset,
    search: params.search,
    type: params.type === "all" ? undefined : params.type,
    dateFrom: params.dateFrom,
    dateTo: params.dateTo,
  });

  const events = response.data;
  const totalEvents = response.meta.total;
  const totalPages = Math.ceil(totalEvents / limit);

  return (
    <div className="flex w-full flex-col gap-8 p-10 pt-6">
      {/* Nagłówek i przycisk dodawania */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Wydarzenia
          </h1>
          <p className="mt-0.5 text-sm text-slate-400">
            Zarządzaj wszystkimi wydarzeniami w szkole.
          </p>
        </div>
        <Button
          asChild
          className="bg-chart-1 hover:bg-chart-1/90 flex h-9 shrink-0 items-center gap-1.5 self-start rounded-lg px-4 text-xs font-bold text-white shadow-sm sm:self-auto"
        >
          <Link href="/admin/new">
            <Plus className="h-4 w-4" />
            Dodaj nowe
          </Link>
        </Button>
      </div>

      {/* Panel filtrów */}
      <AdminEventsFilter />

      {/* Tabela i paginacja */}
      <AdminEventsTable
        events={events}
        totalEvents={totalEvents}
        totalPages={totalPages}
        currentPage={currentPage}
        limit={limit}
      />
    </div>
  );
}
