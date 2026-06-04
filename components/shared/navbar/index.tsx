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
import { User } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbSchool } from "react-icons/tb";

// Glowny pasek nawigacji dla gosci (niezalogowanych)
const Navbar = ({ user }: { user: User | null }) => {
  const pathname = usePathname();

  // Linki nawigacyjne w menu
  const navItems = [
    {
      name: "O nas",
      link: "/",
    },
    {
      name: "Wydarzenia",
      link: "/events",
    },
    {
      name: "Kontakt",
      link: "/contact",
    },
  ];

  return (
    <nav className="bg-surface/90 fixed top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 items-center justify-between px-20">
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

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="cursor-pointer">
              <Avatar>
                <AvatarImage src="/photo.png" alt="Zdjęcie profilowe" />
                <AvatarFallback>
                  {user.firstName.charAt(0) + user.lastName.charAt(0)}
                </AvatarFallback>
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
        ) : (
          <div className="flex items-center gap-4">
            <Button size="lg" asChild>
              <Link href={"/auth/login"}>Zaloguj się</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
