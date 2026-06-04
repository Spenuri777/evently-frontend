export const MONTH_LABELS: Record<number, string> = {
  0: "STY",
  1: "LUT",
  2: "MAR",
  3: "KWI",
  4: "MAJ",
  5: "CZE",
  6: "LIP",
  7: "SIE",
  8: "WRZ",
  9: "PAŹ",
  10: "LIS",
  11: "GRU",
};

export const getCategoryStyle = (type?: string) => {
  const norm = (type || "").toLowerCase();
  switch (norm) {
    case "konkurs":
      return { bg: "bg-[#dce3e9]", text: "text-[#464e53]", label: "KONKURS" };
    case "wycieczka":
      return { bg: "bg-[#d4e8f7]", text: "text-[#1a5f8a]", label: "WYCIECZKA" };
    case "zebranie":
      return { bg: "bg-[#e8f5e9]", text: "text-[#2e7d32]", label: "ZEBRANIE" };
    case "sportowy":
    case "sport":
      return { bg: "bg-[#fff3e0]", text: "text-[#e65100]", label: "SPORTOWY" };
    case "kulturalny":
    case "kultura":
      return { bg: "bg-[#f3e5f5]", text: "text-[#6a1b9a]", label: "KULTURALNY" };
    default:
      return { bg: "bg-slate-100", text: "text-slate-700", label: (type || "WYDARZENIE").toUpperCase() };
  }
};

export const parseDateString = (dateStr?: string) => {
  if (!dateStr) return { day: 1, month: "BIE" };
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    return {
      day,
      month: MONTH_LABELS[monthIndex] || "BIE",
    };
  }
  const d = new Date(dateStr);
  return {
    day: d.getDate(),
    month: MONTH_LABELS[d.getMonth()] || "BIE",
  };
};
