import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { getUserProfile } from "@/lib/actions/auth.actions";
import AdminBreadcrumb from "@/components/shared/admin-breadcrumb";
import { Role } from "@/types";

// Layout panelu administratora
export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Dane zalogowanego uzytkownika
  const user = await getUserProfile();
  const firstName = user?.firstName || "Jan";
  const lastName = user?.lastName || "Kowalski";
  const initials = `${firstName[0] || "J"}${lastName[0] || "K"}`;

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex h-screen w-full flex-col bg-[#f9fafb]">
        
        {/* Naglowek z okruszkami chleba i awatarem */}
        <header className="flex h-16 w-full shrink-0 items-center justify-between border-b border-slate-200 bg-white px-8">
          
          <AdminBreadcrumb />

          
          <div className="flex items-center gap-3">
            <div className="flex flex-col justify-center text-right leading-tight">
              <span className="text-sm font-semibold text-slate-800">
                {firstName} {lastName}
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                {user?.role === Role.ADMIN ? "Administrator" : "Nauczyciel"}
              </span>
            </div>
            
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#026aa2] text-sm font-bold text-white shadow-xs">
              {initials}
            </div>
          </div>
        </header>

        
        {/* Zawartosc podstrony */}
        <section className="flex-1 overflow-y-auto">{children}</section>
      </main>
    </SidebarProvider>
  );
}
