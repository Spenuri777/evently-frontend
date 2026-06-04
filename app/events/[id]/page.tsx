import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { eventsService } from "@/lib/services/events.service";
import Link from "next/link";
import { TbCalendar, TbMapPin, TbStar, TbUser, TbX } from "react-icons/tb";
import EventButton from "./_components/event-button";
import EventRating from "./_components/event-rating";

// Strona szczegolow pojedynczego wydarzenia
const EventPage = async (props: { params: Promise<{ id: string }> }) => {
  const { id } = await props.params;

  // Pobieranie szczegolowych informacji o wydarzeniu
  const {
    title,
    description,
    type,
    date,
    time,
    location,
    participant_limit,
    organizer,
    participant_count,
    is_registered,
    avg_rating,
    rating_count,
    user_rating,
  } = await eventsService.getById(id);

  // Obliczanie zajetych miejsc i paska postepu
  const safeParticipantCount = Math.max(
    0,
    Math.min(participant_count || 0, participant_limit || 0),
  );
  const registrationPercent =
    participant_limit > 0
      ? Math.round((safeParticipantCount / participant_limit) * 100)
      : 0;

  return (
    
    <div className="bg-background flex min-h-screen items-center justify-center p-4 pt-16">
      
      <div className="border-border/65 bg-popover text-popover-foreground w-full w-xl overflow-hidden rounded-lg border shadow-[0_24px_60px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.3),0_8px_24px_rgba(0,0,0,0.2)]">
        
        <div className="relative p-6 pb-4">
          <Link
            href="/events"
            className="text-muted-foreground hover:text-foreground absolute top-6 right-6 transition-colors"
          >
            <TbX className="h-5 w-5" />
          </Link>

          
          <div className="mb-3 flex items-center gap-2">
            <Badge
              variant="secondary"
              className="hover:bg-badge-konkurs-bg/80 border-none bg-(--color-badge-konkurs-bg) px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-(--color-badge-konkurs-text) uppercase"
            >
              {type}
            </Badge>

            
            <div className="flex items-center space-x-1 rounded-full text-sm">
              <TbStar className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              <span className="text-chart-1 font-semibold">
                {avg_rating && avg_rating > 0 ? avg_rating.toFixed(1) : "0.0"}
              </span>
              <span className="text-muted-foreground text-xs">
                ({rating_count || 0})
              </span>
            </div>
          </div>

          <h2 className="text-foreground text-2xl font-bold">{title}</h2>
        </div>

        <Separator className="bg-border" />

        
        <div className="space-y-6 p-6">
          
          <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
            <div className="text-secondary-foreground flex items-center text-sm">
              <TbCalendar className="text-primary mr-2 h-4 w-4" />
              {date}
            </div>
            <div className="text-secondary-foreground flex items-center text-sm">
              <TbMapPin className="text-primary mr-2 h-4 w-4" />
              {location}
            </div>
            <div className="text-secondary-foreground flex items-center text-sm">
              <TbUser className="text-primary mr-2 h-4 w-4" />
              Organizator: {organizer?.firstName + " " + organizer?.lastName}
            </div>
          </div>

          
          <div className="space-y-2">
            <h3 className="text-foreground text-[15px] font-semibold">
              Opis wydarzenia
            </h3>
            <p className="text-secondary-foreground text-sm leading-relaxed">
              {description}
            </p>
          </div>

          
          <EventRating eventId={id} initialRating={user_rating} />

          
          <div className="w-full space-y-2.5 pt-2">
            <Field className="w-full">
              <FieldLabel htmlFor="progress-upload">
                <span className="text-foreground font-bold">
                  Zajęte miejsca
                </span>
                <span className="text-muted-foreground ml-auto font-medium">
                  {participant_count}/{participant_limit} {registrationPercent}%
                </span>
              </FieldLabel>
              <Progress
                className="h-2.5"
                value={registrationPercent}
                id="progress-upload"
              />
            </Field>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 border-t bg-blue-50/40 p-6 pt-4">
          <Button
            asChild
            variant="outline"
            className="border-chart-1 text-chart-1 hover:bg-chart-1/5 hover:text-chart-1 bg-white px-6"
          >
            <Link href="/events">Zamknij</Link>
          </Button>
          {new Date() < new Date(date) && (
            <EventButton eventId={id} isRegistered={is_registered} />
          )}
        </div>
      </div>
    </div>
  );
};

export default EventPage;
