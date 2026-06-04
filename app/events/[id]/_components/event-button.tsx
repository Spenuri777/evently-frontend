"use client";

import { Button } from "@/components/ui/button";
import {
  registerForEvent,
  unsubscribeFromEvent,
} from "@/lib/actions/events.actions";
import { useTransition } from "react";
import { toast } from "sonner";

// Przycisk do zapisywania sie i wypisywania z wydarzenia
const EventButton = ({
  eventId,
  isRegistered,
}: {
  eventId: string;
  isRegistered: boolean;
}) => {
  const [isPending, startTransition] = useTransition();

  // Wywolanie akcji zapisu lub rezygnacji w zaleznosci od aktualnego stanu
  const handleClick = async () => {
    startTransition(async () => {
      const res = isRegistered
        ? await unsubscribeFromEvent(eventId)
        : await registerForEvent(eventId);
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
    <Button
      onClick={() => handleClick()}
      className="bg-chart-1 text-primary-foreground hover:bg-chart-1/90 px-6"
      disabled={isPending}
    >
      {isPending ? "Zapisywanie..." : isRegistered ? "Zrezygnuj" : "Zapisz się"}
    </Button>
  );
};

export default EventButton;
