import { Role } from "./user";


export interface LoginPayload {
  
  email: string;

  
  password: string;
}


export interface RegisterPayload {
  
  email: string;

  
  password: string;

  
  firstName: string;

  
  lastName: string;

  
  class: string;
}


export interface UserResponse {
  
  id: string;

  
  email: string;

  
  firstName: string;

  
  lastName: string;

  
  createdAt: string;

  
  class: string;

  
  isActive: boolean;
}


export interface AuthResponse {
  
  user: UserResponse;

  
  accessToken: string;
}

export interface UserProfile {
  
  id: string;

  
  email: string;

  
  firstName: string;

  
  lastName: string;

  
  createdAt: string;

  
  class: string;

  
  isActive: boolean;

  
  role: Role;
}
