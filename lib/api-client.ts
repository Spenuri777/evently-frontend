import { cookies } from "next/headers";

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

export const apiClient = {
  async get<T>(endpoint: string, init?: RequestInit): Promise<T> {
    
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    const headers = new Headers(init?.headers);
    headers.set("Content-Type", "application/json");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${getBaseUrl()}${endpoint}`, {
      ...init,
      method: "GET",
      headers,
    });

    if (!response.ok) {
      
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.message || `API Error: ${response.status}`);
    }

    return response.json();
  },
};
