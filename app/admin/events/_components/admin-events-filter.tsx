"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const EVENT_TYPES = [
  { id: "all", label: "Wszystkie" },
  { id: "konkurs", label: "Konkurs" },
  { id: "wycieczka", label: "Wycieczka" },
  { id: "zebranie", label: "Zebranie" },
  { id: "sportowy", label: "Sportowy" },
  { id: "kulturalny", label: "Kulturalny" },
] as const;

export default function AdminEventsFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") || "";
  const selectedType = searchParams.get("type") || "all";
  const dateFrom = searchParams.get("dateFrom") || "";
  const dateTo = searchParams.get("dateTo") || "";

  const [localSearch, setLocalSearch] = useState(urlSearch);

  const updateUrl = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleClearFilters = () => {
    setLocalSearch("");
    router.push(pathname, { scroll: false });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== urlSearch) {
        updateUrl({ search: localSearch || null });
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [localSearch, urlSearch]);

  useEffect(() => {
    if (urlSearch === "") {
      setLocalSearch("");
    }
  }, [urlSearch]);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Szukaj */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="search-input" className="text-[13px] font-semibold text-slate-800 tracking-wide ">
            Szukaj
          </Label>
          <div className="relative flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-slate-400 pointer-events-none" />
            <Input
              id="search-input"
              type="text"
              placeholder="Tytuł wydarzenia..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 pr-3 text-xs placeholder:text-slate-400 focus-visible:ring-[#005691]/20 focus-visible:border-[#005691]"
            />
          </div>
        </div>

        {/* Typ */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="type-select" className="text-[13px] font-semibold text-slate-800 tracking-wide ">
            Typ
          </Label>
          <Select
            value={selectedType}
            onValueChange={(val) => updateUrl({ type: val || null })}
          >
            <SelectTrigger
              id="type-select"
              className="h-9! rounded-lg border-slate-200 bg-slate-50/50 text-[13px] text-slate-700 focus:ring-[#005691]/20 focus:border-[#005691] w-full"
            >
              <SelectValue placeholder="Wszystkie" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {EVENT_TYPES.map((type) => (
                <SelectItem
                  key={type.id}
                  value={type.id}
                  className="text-xs text-slate-700 focus:bg-slate-50 focus:text-slate-900"
                >
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Data od */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="date-from-input" className="text-[13px] font-semibold text-slate-800 tracking-wide ">
            Data od
          </Label>
          <input
            id="date-from-input"
            type="date"
            value={dateFrom}
            onChange={(e) => updateUrl({ dateFrom: e.target.value || null })}
            className="box-border h-9 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-xs text-slate-700 transition-colors duration-150 outline-none focus:border-[#005691] focus:ring-1 focus:ring-[#005691]/20"
          />
        </div>

        {/* Data do */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="date-to-input" className="text-[13px] font-semibold text-slate-800 tracking-wide ">
            Data do
          </Label>
          <input
            id="date-to-input"
            type="date"
            value={dateTo}
            onChange={(e) => updateUrl({ dateTo: e.target.value || null })}
            className="box-border h-9 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-xs text-slate-700 transition-colors duration-150 outline-none focus:border-[#005691] focus:ring-1 focus:ring-[#005691]/20"
          />
        </div>

        {/* Przycisk resetowania */}
        <div className="flex flex-col gap-1.5 justify-end">
          <Button
            variant="outline"
            onClick={handleClearFilters}
            className="h-9 w-full rounded-lg border-slate-200 text-[13px] text-slate-500 hover:bg-slate-50 font-semibold"
          >
            Resetuj filtry
          </Button>
        </div>
      </div>
    </div>
  );
}
