import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { getUserProfile } from "@/lib/actions/auth.actions";

// Layout dla strony glownej
export default async function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUserProfile();

  return (
    <div className="relative flex min-h-screen flex-col antialiased">
      <Navbar user={user} />
      <div className="flex flex-col items-center justify-center">
        <main className="flex w-full flex-col items-center gap-24 lg:gap-28 2xl:gap-32">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
