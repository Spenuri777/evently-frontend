"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { getUserProfile } from "./auth.actions";

import { Role } from "@/types";
import { DashboardStats } from "@/types/admin";

export interface EventParticipant {
  user_id: string;
  name: string;
  class: string;
  email: string;
  registered_at: string;
}

export interface EventDetailsMinimal {
  id: string;
  title: string;
  participant_limit: number;
  participant_count: number;
}

export interface GetEventParticipantsResponse {
  event: EventDetailsMinimal;
  participants: EventParticipant[];
}

export async function getDashboardStats(): Promise<DashboardStats | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return null;
    }

    const user = await getUserProfile();
    
    
    if (user?.role !== Role.TEACHER && user?.role !== Role.ADMIN) {
      return null;
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/admin/stats`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      
      
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    
    
    return await response.json();
  } catch (error) {
    return null;
  }
}

export async function getEventParticipants(
  eventId: string,
): Promise<GetEventParticipantsResponse | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      return null;
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

    const response = await fetch(`${baseUrl}/admin/events/${eventId}/participants`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    return null;
  }
}

export async function deleteEventParticipant(eventId: string, userId: string) {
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

    const response = await fetch(
      `${baseUrl}/admin/events/${eventId}/participants/${userId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        status: false,
        message:
          errorData.message ||
          "Wystąpił błąd przy usuwaniu uczestnika z wydarzenia.",
      };
    }

    revalidatePath(`/admin/participants/${eventId}`);
    revalidatePath(`/events/${eventId}`);

    return {
      status: true,
      message: "Pomyślnie usunięto uczestnika z wydarzenia!",
    };
  } catch (error) {
    return {
      status: false,
      message: "Wystąpił błąd!",
    };
  }
}

