import { Event } from './event';
import { Registration } from './registration';
import { Rating } from './rating';


export enum Role {
  USER = 'USER',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN',
}


export interface User {
  
  id: string;

  
  email: string;

  
  firstName: string;

  
  lastName: string;

  
  createdAt: string;

  
  role: Role;

  
  class: string | null;

  
  isActive: boolean;

  
  organized_events?: Event[];

  
  registrations?: Registration[];

  
  ratings?: Rating[];
}


export interface UpdateUserPayload {
  firstName: string;
  lastName: string;
}
