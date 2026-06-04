import { Event } from './event';
import { User } from './user';


export interface Rating {
  
  id: string;

  
  event_id: string;

  
  user_id: string;

  
  rating: number;

  
  event?: Event;

  
  user?: User;

  
  created_at: string;

  
  updated_at: string;
}


export interface CreateRatingPayload {
  
  rating: number;
}
