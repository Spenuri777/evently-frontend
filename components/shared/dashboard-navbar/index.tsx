"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logoutAction } from "@/lib/actions/auth.actions";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbSchool } from "react-icons/tb";

// Pasek nawigacji dla zalogowanego uzytkownika
const DashboardNavbar = ({ initials }: { initials: string }) => {
  const pathname = usePathname();

  // Elementy menu nawigacji
  const navItems = [
    {
      name: "Wydarzenia",
      link: "/events",
    },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b bg-white/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">
        <Link
          className="font-headline-sm text-headline-sm text-primary flex items-center gap-2 font-bold"
          href="/"
        >
          <TbSchool className="text-3xl" />
          Evently
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.link;

            return (
              <Link
                key={item.link}
                href={item.link}
                className={`pb-1 transition-colors duration-150 ${
                  isActive
                    ? "border-primary text-primary border-b-2 font-bold"
                    : "hover:text-primary font-medium"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild className="cursor-pointer">
            <Avatar>
              <AvatarImage src="/photo.png" alt="Zdjęcie profilowe" />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Moje konto</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Button
                  className="cursor-pointer"
                  onClick={() => logoutAction()}
                >
                  Wyloguj się
                </Button>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
