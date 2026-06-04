import { User } from "./user";
import { Registration } from "./registration";
import { Rating } from "./rating";


export enum EventType {
  KONKURS = "konkurs",
  WYCIECZKA = "wycieczka",
  ZEBRANIE = "zebranie",
  SPORTOWY = "sportowy",
  KULTURALNY = "kulturalny",
}


export interface Event {
  
  id: string;

  
  title: string;

  
  description: string;

  
  type: EventType;

  
  date: string;

  
  time: string;

  
  location: string;

  
  participant_limit: number;

  
  organizer_id: string;

  
  organizer?: User;

  participant_count: number;
  avg_rating: number;
  rating_count: number;
  is_registered: boolean;
  user_rating: number | null;

  
  created_at: string;

  
  updated_at: string;
}


export interface CreateEventPayload {
  
  title: string;

  
  description: string;

  
  type: EventType;

  
  date: string;

  
  time?: string;

  
  location?: string;

  
  participant_limit?: number;

  
  registrations?: Registration[];

  
  ratings?: Rating[];
}


export interface UpdateEventPayload extends Partial<CreateEventPayload> {}
