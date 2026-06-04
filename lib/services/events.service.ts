import { apiClient } from "@/lib/api-client";
import { Event } from "@/types/event";


export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    limit: number;
    offset: number;
  };
}


export interface GetEventsParams {
  limit?: number;
  offset?: number;
  search?: string;
  type?: string;
  dateFrom?: string;
  dateTo?: string;
  myRegistrations?: boolean;
}

export const eventsService = {
  async getAll(params?: GetEventsParams): Promise<PaginatedResponse<Event>> {
    const searchParams = new URLSearchParams();

    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          searchParams.append(key, String(value));
        }
      });
    }

    const queryString = searchParams.toString();
    const endpoint = queryString ? `/events?${queryString}` : "/events";

    return apiClient.get<PaginatedResponse<Event>>(endpoint);
  },

  async getById(eventId: string): Promise<Event> {
    return apiClient.get<Event>(`/events/${eventId}`);
  },
};
