"use client";

import { useEffect, useState } from "react";
import { TbSearch } from "react-icons/tb";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const EVENT_TYPES = [
  { id: "konkurs", label: "Konkurs" },
  { id: "wycieczka", label: "Wycieczka" },
  { id: "zebranie", label: "Zebranie" },
  { id: "sportowy", label: "Sportowy" },
  { id: "kulturalny", label: "Kulturalny" },
] as const;

// Panel boczny z filtrami wyszukiwania wydarzen
const EventsSidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") || "";
  const selectedType = searchParams.get("type") || "";
  const dateFrom = searchParams.get("dateFrom") || "";
  const dateTo = searchParams.get("dateTo") || "";
  const myRegistrations = searchParams.get("myRegistrations") === "true";

  const [localSearch, setLocalSearch] = useState(urlSearch);

  // Funkcja aktualizujaca parametry wyszukiwania w adresie URL
  const updateUrl = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    
    params.set("page", "1");

    
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== urlSearch) {
        updateUrl({ search: localSearch || null });
      }
    }, 400); 

    return () => clearTimeout(timer);
  }, [localSearch, urlSearch]);

  const handleClearFilters = () => {
    setLocalSearch("");
    
    router.push(pathname, { scroll: false });
  };

  const toggleType = (id: string) => {
    
    
    const isSelected = selectedType === id;
    updateUrl({ type: isSelected ? null : id });
  };

  return (
    <aside className="sticky top-22 flex w-52 shrink-0 flex-col gap-4 rounded-[0.875rem] border border-gray-200 bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      
      <div className="relative flex items-center">
        <TbSearch className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
        <Input
          id="events-search"
          type="text"
          placeholder="Szukaj wydarzeń..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="h-8.5 rounded-lg border-slate-200 bg-slate-50 pl-8 text-[13px] placeholder:text-[13px] placeholder:text-slate-400"
        />
      </div>

      
      <div className="flex flex-col gap-2">
        <p className="m-0 text-sm font-bold text-slate-800">Typ</p>
        <div className="flex flex-col gap-1.5">
          {EVENT_TYPES.map(({ id, label }) => (
            <div key={id} className="flex items-center gap-2">
              <Checkbox
                id={`type-${id}`}
                checked={selectedType === id}
                onCheckedChange={() => toggleType(id)}
                className="h-[0.9rem] w-[0.9rem] rounded-[0.2rem]"
              />
              <Label
                htmlFor={`type-${id}`}
                className={cn(
                  "cursor-pointer text-[13px] leading-none text-slate-700 select-none",
                  selectedType === id && "font-medium text-[#3a7fc1]",
                )}
              >
                {label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      
      <div className="flex flex-col gap-2">
        <p className="m-0 text-sm font-bold text-slate-800">Data od/do</p>
        <input
          id="date-from"
          type="date"
          value={dateFrom}
          onChange={(e) => updateUrl({ dateFrom: e.target.value || null })}
          className="box-border h-8.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[13px] text-slate-700 transition-colors duration-150 outline-none focus:border-[#3a7fc1]"
        />
        <input
          id="date-to"
          type="date"
          value={dateTo}
          onChange={(e) => updateUrl({ dateTo: e.target.value || null })}
          className="box-border h-8.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[13px] text-slate-700 transition-colors duration-150 outline-none focus:border-[#3a7fc1]"
        />
      </div>

      
      <div className="flex items-center justify-between gap-2">
        <Label
          htmlFor="my-registrations"
          className="cursor-pointer text-sm font-bold text-slate-800"
        >
          Moje zapisy
        </Label>
        <Switch
          id="my-registrations"
          checked={myRegistrations}
          onCheckedChange={(checked) =>
            updateUrl({ myRegistrations: checked ? "true" : null })
          }
        />
      </div>

      
      <Button
        id="clear-filters-btn"
        variant="outline"
        className="h-8.5 w-full rounded-lg border-slate-300 bg-transparent text-[13px] text-slate-700 hover:bg-slate-100"
        onClick={handleClearFilters}
      >
        Wyczyść filtry
      </Button>
    </aside>
  );
};

export default EventsSidebar;
