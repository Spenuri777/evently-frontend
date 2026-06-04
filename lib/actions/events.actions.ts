"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function registerForEvent(eventId: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        status: false,
        message: "Brak autoryzacji",
      };
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/events/${eventId}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        status: false,
        message:
          errorData.message || "Wystąpił błąd przy zapisie na wydarzenie.",
      };
    }

    revalidatePath(`/events`);

    return {
      status: true,
      message: "Pomyślnie zapisano na wydarzenie!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}

export async function unsubscribeFromEvent(eventId: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        status: false,
        message: "Brak autoryzacji",
      };
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/events/${eventId}/register`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        status: false,
        message:
          errorData.message || "Wystąpił błąd przy wypisywaniu z wydarzenia.",
      };
    }

    revalidatePath(`/events/${eventId}`);

    return {
      status: true,
      message: "Pomyślnie wypisano z wydarzenia!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}

export async function rateEvent(eventId: string, rating: number) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        status: false,
        message: "Brak autoryzacji",
      };
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/events/${eventId}/rating`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ rating }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        status: false,
        message:
          errorData.message || "Wystąpił błąd przy ocenianiu wydarzenia.",
      };
    }

    revalidatePath(`/events/${eventId}`);
    revalidatePath(`/events`);

    return {
      status: true,
      message: "Pomyślnie oceniono wydarzenie!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}

export async function addNewEvent(eventData: {
  title: string;
  description: string;
  type: string;
  date: string;
  time?: string;
  location?: string;
  participant_limit?: number;
}) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        status: false,
        message: "Brak autoryzacji",
      };
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        status: false,
        message:
          errorData.message || "Wystąpił błąd przy dodawaniu wydarzenia.",
      };
    }

    revalidatePath(`/events`);

    return {
      status: true,
      message: "Pomyślnie dodano wydarzenie!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}

export async function deleteEvent(eventId: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        status: false,
        message: "Brak autoryzacji",
      };
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/events/${eventId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        status: false,
        message: errorData.message || "Wystąpił błąd przy usuwaniu wydarzenia.",
      };
    }

    revalidatePath(`/events`);

    return {
      status: true,
      message: "Pomyślnie usunięto wydarzenie!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}

import { UpdateEventPayload } from "@/types/event";

export async function updateEvent(
  eventId: string,
  eventData: UpdateEventPayload,
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return {
        status: false,
        message: "Brak autoryzacji",
      };
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/events/${eventId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        status: false,
        message:
          errorData.message || "Wystąpił błąd przy aktualizacji wydarzenia.",
      };
    }

    revalidatePath(`/events`);
    revalidatePath(`/events/${eventId}`);

    return {
      status: true,
      message: "Pomyślnie zaktualizowano wydarzenie!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}
