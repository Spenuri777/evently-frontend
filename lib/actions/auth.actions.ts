"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginFormValues } from "@/app/auth/login/page";
import { UserProfile } from "@/types";

export const signInAction = async (
  formData: LoginFormValues,
): Promise<{ status: boolean; message: string }> => {
  const response = await fetch("http://localhost:3000/api/v1/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: formData.identifier,
      password: formData.password,
    }),
  });

  // const response = await fetch("http://localhost:3000/api/v1/auth/register", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({
  //     email: "jan.kowalski@szkola.pl",
  //     password: "haslo1234",
  //     firstName: "Jan",
  //     lastName: "Kowalski",
  //     class: "3A",
  //   }),
  // });

  const data = await response.json();

  if (!response.ok) {
    return {
      status: false,
      message: data.message ?? "Nieprawidłowy login lub hasło",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set("accessToken", data.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return { status: true, message: "Pomyślnie zalogowano" };
};

export const getUserProfile = async (): Promise<UserProfile | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    return null;
  }

  const response = await fetch("http://localhost:3000/api/v1/auth/profile", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    return null;
  }
  return data;
};

export const logoutAction = async (): Promise<void> => {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
  redirect("/auth/login");
};
