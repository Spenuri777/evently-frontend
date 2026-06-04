import { Event } from "@/types/event";

export enum EventType {
  KONKURS = "konkurs",
  WYCIECZKA = "wycieczka",
  ZEBRANIE = "zebranie",
  SPORTOWY = "sportowy",
  KULTURALNY = "kulturalny",
}

export type EventCategory = EventType | string;

export interface EventCardProps extends Partial<Event> {
  
  id?: string;
  category?: EventCategory;
  day?: number;
  month?: string;
  timeRange?: string;
  rating?: number;
  avg_rating?: number;
  participant_count?: number;
  closed?: boolean;
  onDetails?: () => void;
  onRegister?: () => void;
}
