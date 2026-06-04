import { Event } from './event';
import { User } from './user';


export interface Registration {
  
  id: string;

  
  event_id: string;

  
  user_id: string;

  
  registered_at: string;

  
  event?: Event;

  
  user?: User;
}
