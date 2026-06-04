"use client";

import { rateEvent } from "@/lib/actions/events.actions";
import { useState, useTransition } from "react";
import { TbStar } from "react-icons/tb";
import { toast } from "sonner";

interface EventRatingProps {
  eventId: string;
  initialRating: number | null;
}

// Gwiazdkowy system oceniania wydarzen (1-5 gwiazdek)
const EventRating = ({ eventId, initialRating }: EventRatingProps) => {
  const [isPending, startTransition] = useTransition();
  const [rating, setRating] = useState<number | null>(initialRating);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const handleRate = async (newRating: number) => {
    if (isPending) return;

    // Optimistic UI - natychmiastowe ustawienie nowej oceny
    setRating(newRating);

    startTransition(async () => {
      const res = await rateEvent(eventId, newRating);
      if (res.status) {
        toast.success(res.message, {
          style: {
            background: "#ecfdf3",
            color: "#008a2e",
            borderColor: "#c0fcd9",
          },
        });
      } else {
        // Przywrocenie poprzedniej oceny w razie bledu
        setRating(initialRating);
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

  const activeRating = hoveredRating !== null ? hoveredRating : rating;

  return (
    <div className="border-border flex flex-col items-center justify-center gap-2 rounded-lg border bg-blue-50/40 p-5 transition-all">
      <div className="flex flex-col gap-0">
        <span className="text-card-foreground text-[15px] font-semibold">
          {rating ? "Twoja ocena tego wydarzenia" : "Oceń to wydarzenie"}
        </span>
        <span className="text-muted-foreground pb-1 text-xs">
          {isPending
            ? "Zapisywanie oceny..."
            : rating
              ? `Oceniono na ${rating} / 5 (Kliknij, aby zmienić)`
              : "Kliknij gwiazdkę, by ocenić"}
        </span>
      </div>
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = activeRating !== null && star <= activeRating;
          return (
            <TbStar
              key={star}
              onMouseEnter={() => !isPending && setHoveredRating(star)}
              onMouseLeave={() => !isPending && setHoveredRating(null)}
              onClick={() => handleRate(star)}
              className={`size-5 cursor-pointer transition-all duration-150 ${
                isPending
                  ? "cursor-not-allowed opacity-50"
                  : "hover:scale-110 active:scale-95"
              } ${
                isFilled
                  ? "fill-primary text-primary"
                  : "text-muted-foreground hover:text-primary fill-none"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default EventRating;
