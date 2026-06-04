"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  TbLayoutDashboard,
  TbCalendar,
  TbUsers,
  TbSettings,
  TbLogout,
  TbChevronDown,
  TbSchool,
} from "react-icons/tb";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { logoutAction } from "@/lib/actions/auth.actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const [eventsOpen, setEventsOpen] = React.useState(true);

  const isActive = (path: string) => pathname === path;

  return (
    <Sidebar className="border-r border-slate-200 bg-white" {...props}>
      <SidebarHeader className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 py-0">
        <Link
          className="font-headline-sm text-headline-sm text-primary flex h-full items-center gap-2 text-2xl font-bold"
          href="/"
        >
          <TbSchool className="text-3xl" />
          Evently
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex flex-col justify-between bg-white p-4">
        {/* Nawigacja panelu bocznego */}
        <div className="space-y-1.5 pt-2">
          <Link
            href="/admin/dashboard"
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-150 ${
              isActive("/admin/dashboard")
                ? "bg-[#0062a3] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <TbLayoutDashboard
              className={`size-5 ${isActive("/admin/dashboard") ? "text-white" : "text-slate-500"}`}
            />
            <span>Panel główny</span>
          </Link>

          <div className="space-y-1">
            <button
              onClick={() => setEventsOpen(!eventsOpen)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <div className="flex items-center gap-3">
                <TbCalendar className="size-5 text-slate-500" />
                <span>Wydarzenia</span>
              </div>
              <TbChevronDown
                className={`size-4 text-slate-400 transition-transform duration-200 ${
                  eventsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {eventsOpen && (
              <div className="ml-6 space-y-1 border-l pl-6">
                <Link
                  href="/admin/events"
                  className={`block py-2 text-sm font-medium transition-colors ${
                    isActive("/admin/events")
                      ? "font-semibold text-[#0062a3]"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Lista
                </Link>
                <Link
                  href="/admin/new"
                  className={`block py-2 text-sm font-medium transition-colors ${
                    isActive("/admin/new")
                      ? "font-semibold text-[#0062a3]"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Dodaj nowe
                </Link>
              </div>
            )}
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-200 bg-white p-4">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="flex w-full cursor-pointer items-center gap-3 rounded-lg bg-red-50 p-5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100">
              <TbLogout className="size-5 text-red-600" />
              Wyloguj się
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Czy na pewno chcesz się wylogować?
              </AlertDialogTitle>
              <AlertDialogDescription>
                Zostaniesz wylogowany ze swojego konta i przekierowany do strony
                logowania.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="bg-white">Anuluj</AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-600 text-white hover:bg-red-700 focus:ring-red-600"
                onClick={async () => {
                  await logoutAction();
                }}
              >
                Wyloguj się
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </SidebarFooter>
    </Sidebar>
  );
}
