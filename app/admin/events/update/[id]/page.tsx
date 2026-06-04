import { getUserProfile } from "@/lib/actions/auth.actions";
import { eventsService } from "@/lib/services/events.service";
import UpdateEventForm from "./_components/update-event-form";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

// Podstrona edycji wybranego wydarzenia
export default async function UpdateEventPage({ params }: PageProps) {
  const { id } = await params;
  const user = await getUserProfile();
  
  // Pobieranie danych o edytowanym wydarzeniu
  let event;
  try {
    event = await eventsService.getById(id);
  } catch (error) {
    return notFound();
  }

  if (!event) {
    return notFound();
  }

  return (
    <div className="flex h-full items-center justify-center gap-8 p-10 pt-6">
      <UpdateEventForm 
        userName={`${user?.firstName || "Jan"} ${user?.lastName || "Kowalski"}`} 
        event={event} 
      />
    </div>
  );
}
