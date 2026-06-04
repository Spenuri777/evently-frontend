import DashboardNavbar from "@/components/shared/dashboard-navbar";
import { getUserProfile } from "@/lib/actions/auth.actions";

// Layout panelu wydarzen dla zalogowanego uzytkownika
export default async function EventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUserProfile();

  return (
    <div className="relative flex min-h-screen flex-col antialiased">
      <DashboardNavbar
        initials={`${user?.firstName[0] ?? "U"}${user?.lastName[0] ?? "K"}`}
      />
      <div className="flex flex-col items-center justify-center">
        <main className="flex w-full flex-col items-center gap-24 lg:gap-28 2xl:gap-32">
          {children}
        </main>
      </div>
    </div>
  );
}
