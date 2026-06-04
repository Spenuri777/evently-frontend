import { eventsService } from "@/lib/services/events.service";
import EventsList from "./_components/events-list";
import EventsSidebar from "./_components/events-sidebar";

interface EventsPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    type?: string;
    dateFrom?: string;
    dateTo?: string;
    myRegistrations?: string;
  }>;
}

// Glowna strona z lista wydarzen dla zalogowanego uzytkownika
const EventsPage = async ({ searchParams }: EventsPageProps) => {
  
  const params = await searchParams;

  // Obliczanie paginacji
  const currentPage = Number(params.page) || 1;
  const limit = 6;
  const offset = (currentPage - 1) * limit;

  // Pobieranie przefiltrowanych wydarzen z API
  const response = await eventsService.getAll({
    limit,
    offset,
    search: params.search,
    type: params.type,
    dateFrom: params.dateFrom,
    dateTo: params.dateTo,
    myRegistrations: params.myRegistrations === "true",
    
    
  });

  const totalEvents = response.meta.total;
  const totalPages = Math.ceil(totalEvents / limit);

  return (
    <div className="relative min-h-screen w-full bg-white pt-16">
      
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e5e7eb40 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb40 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-start gap-7 px-8 pt-8 pb-12">
        <EventsSidebar />
        <EventsList
          events={response.data} 
          totalEvents={totalEvents}
          totalPages={totalPages}
          currentPage={currentPage} 
        />
      </div>
    </div>
  );
};

export default EventsPage;
