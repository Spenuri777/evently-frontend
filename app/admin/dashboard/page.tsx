import { getDashboardStats } from "@/lib/actions/admin.actions";
import { getUserProfile } from "@/lib/actions/auth.actions";

// Formatowanie daty na jezyk polski
const formatPolishDate = (dateStr: string) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const day = String(date.getDate()).padStart(2, "0");
  const months = [
    "Sty",
    "Lut",
    "Mar",
    "Kwi",
    "Maj",
    "Cze",
    "Lip",
    "Sie",
    "Wrze",
    "Paź",
    "Lis",
    "Gru",
  ];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

// Klasy stylowania dla etykiet typow wydarzen
const getTypeBadgeClasses = (type: string) => {
  const normalized = type?.toLowerCase() || "";
  switch (normalized) {
    case "konkurs":
      return "bg-[#e2e8f0] text-[#475569]";
    case "wycieczka":
      return "bg-[#e0f2fe] text-[#0369a1]";
    case "sportowy":
    case "sport":
      return "bg-[#ffedd5] text-[#c2410c]";
    case "kulturalny":
      return "bg-[#f3e8ff] text-[#7e22ce]";
    case "zebranie":
      return "bg-[#fee2e2] text-[#b91c1c]";
    default:
      return "bg-slate-100 text-slate-700";
  }
};

// Glowny komponent panelu statystyk dashboardu
const DashboardPage = async () => {
  const user = await getUserProfile();
  const firstName = user?.firstName || "Jan";
  const data = await getDashboardStats();

  const maxParticipantCount = data?.most_popular
    ? Math.max(...data.most_popular.map((item) => item.participant_count), 1)
    : 1;

  return (
    <div className="relative w-full bg-[#f9fafb]">
      <div
        className="absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(to right, #d1d5db 1px, transparent 1px),
            linear-gradient(to bottom, #d1d5db 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-8 p-10 pt-6">
        <h1 className="text-3xl font-bold tracking-tight text-[#1b2328]">
          Cześć, {firstName} 👋 Oto podsumowanie
        </h1>

        <div className="grid grid-cols-4 gap-8">
          <div className="flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-sm font-semibold text-slate-500">
              Całkowita liczba wydarzeń
            </p>
            <h1 className="text-5xl font-extrabold text-[#0062a3]">
              {data?.total_events ?? 0}
            </h1>
          </div>

          <div className="flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-500">
                Wszystkie zapisy
              </p>
            </div>
            <h1 className="text-5xl font-extrabold text-slate-900">
              {data?.total_registrations ?? 0}
            </h1>
          </div>

          <div className="flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-sm font-semibold text-slate-500">
              Nadchodzące wydarzenia
            </p>
            <h1 className="text-5xl font-extrabold text-slate-900">
              {data?.upcoming_7_days ?? 0}
            </h1>
          </div>

          <div className="flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-sm font-semibold text-slate-500">
              Średnia ocena
            </p>
            <h1 className="flex items-baseline gap-1 text-5xl font-extrabold text-[#f3a825]">
              {data?.avg_rating ? Number(data.avg_rating).toFixed(1) : "0.0"}
              <span className="text-3xl text-[#f3a825]">★</span>
            </h1>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="flex-1 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Ostatnio dodane
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-bold tracking-wider text-slate-400 uppercase">
                    <th className="pr-4 pb-3 font-semibold">Tytuł</th>
                    <th className="px-4 pb-3 font-semibold">Typ</th>
                    <th className="pb-3 pl-4 font-semibold">Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data?.recent_events && data.recent_events.length > 0 ? (
                    data.recent_events.map((event) => (
                      <tr key={event.id} className="group hover:bg-slate-50/50">
                        <td className="py-4 pr-4 text-sm font-semibold text-slate-800">
                          {event.title}
                        </td>
                        <td className="px-4 py-4 text-sm">
                          <span
                            className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-extrabold tracking-wide uppercase ${getTypeBadgeClasses(
                              event.type,
                            )}`}
                          >
                            {event.type}
                          </span>
                        </td>
                        <td className="py-4 pl-4 text-sm font-medium text-slate-500">
                          {formatPolishDate(event.date)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="py-8 text-center text-sm text-slate-400"
                      >
                        Brak niedawno dodanych wydarzeń
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="w-[450px] shrink-0 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Najczęściej zapisywane
            </h2>
            <div className="flex flex-col gap-6">
              {data?.most_popular && data.most_popular.length > 0 ? (
                data.most_popular.map((item, index) => {
                  const rank = index + 1;
                  const percent = Math.round(
                    (item.participant_count / maxParticipantCount) * 100,
                  );

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        <div
                          className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold shadow-xs ${
                            rank === 1
                              ? "bg-[#0062a3] text-white"
                              : "bg-[#f1f5f9] text-slate-500"
                          }`}
                        >
                          {rank}
                        </div>
                        <div className="flex min-w-0 flex-col justify-center leading-tight">
                          <span className="truncate text-sm font-semibold text-slate-800">
                            {item.title}
                          </span>
                          <span className="mt-0.5 text-[11px] font-bold text-slate-400 uppercase">
                            {item.participant_count}{" "}
                            {item.participant_count === 1
                              ? "zapis"
                              : item.participant_count > 1 &&
                                  item.participant_count < 5
                                ? "zapisy"
                                : "zapisów"}
                          </span>
                        </div>
                      </div>

                      <div className="w-24 shrink-0">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[#0062a3] transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-sm text-slate-400">
                  Brak zapisów na wydarzenia
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
