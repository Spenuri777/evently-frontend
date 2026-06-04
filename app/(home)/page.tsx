import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import {
  TbArrowRight,
  TbBellRinging,
  TbClock,
  TbInfoCircle,
  TbLogin,
  TbMapPin,
  TbSearch,
  TbUserCheck,
  TbWorldSearch,
} from "react-icons/tb";

// Glowna strona aplikacji
const Home = () => {
  return (
    <div className="relative min-h-[900px] w-full bg-white">
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.15) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="relative z-10 w-full">
        <div
          id="tool"
          className="relative flex w-full flex-col items-center justify-center pt-16"
        >
          <section className="flex h-full w-full flex-col items-center justify-center gap-20 p-20 xl:gap-30 2xl:flex-row 2xl:gap-4">
            <div className="align-center flex flex-col justify-center gap-10 md:w-1/2">
              <Badge
                variant="secondary"
                className="text-md gap-3 px-6 py-4 font-normal"
              >
                <TbBellRinging className="text-xl" /> Nowy system dla
                zarządzania dla szkół
              </Badge>

              <h1 className="text-7xl font-bold">
                Zarządzaj wydarzeniami szkolnymi w jednym miejscu
              </h1>

              <p className="text-secondary-foreground text-2xl font-normal">
                Z łatwością planuj, organizuj i uczestnicz w życiu szkoły.
                Wszystkie konkursy, zebrania i wycieczki zebrane w czytelny
                harmonogram.
              </p>

              <div className="border-border focus-within:border-primary focus-within:ring-primary flex max-w-md items-center rounded-full border bg-white p-2 pl-3 shadow-sm transition-all focus-within:ring-1">
                <TbSearch className="text-secondary-foreground text-2xl" />
                <input
                  className="text-on-surface placeholder-text-muted grow border-none bg-transparent px-3 text-base outline-none focus:ring-0"
                  placeholder="Szukaj wydarzeń, sal lub organizatorów..."
                  type="text"
                />
                <button className="bg-primary hover:bg-primary-dark text-on-primary flex h-10 w-10 items-center justify-center rounded-full transition-colors">
                  <TbArrowRight className="text-secondary text-2xl" />
                </button>
              </div>

              <div className="flex gap-5">
                <Button size="lg" className="p-6 px-8 text-lg" asChild>
                  <Link href="/events">Przeglądaj wydarzenia</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white p-6 px-8 text-lg"
                  asChild
                >
                  <Link href="/auth/login">Zaloguj się jako admin</Link>
                </Button>
              </div>
            </div>

            <div className="align-center flex justify-center md:w-1/2">
              <div className="border-border relative flex h-100 w-125 items-center justify-center overflow-hidden rounded-xl border bg-[#d7dff2] shadow-sm">
                <div className="from-primary-fixed to-surface-container absolute inset-0 bg-linear-to-br"></div>
                <div className="relative z-10 flex w-3/4 rotate-2 transform flex-col items-center gap-4 rounded-lg bg-white p-8 shadow-md">
                  <div className="border-border flex w-full items-center justify-between border-b pb-4">
                    <h3 className="text-lg font-semibold">Marzec 2026</h3>
                    <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#ef4444]"></div>
                      <div className="h-3 w-3 rounded-full bg-[#e6a817]"></div>
                      <div className="h-3 w-3 rounded-full bg-[#5795d9]"></div>
                    </div>
                  </div>
                  <div className="mt-2 w-full space-y-3">
                    <div className="bg-badge-wycieczka-bg flex h-10 items-center gap-3 rounded">
                      <div className="bg-badge-wycieczka-text h-full w-2 rounded-l"></div>
                      <span className="font-ui-small text-badge-wycieczka-text">
                        Wycieczka do Muzeum
                      </span>
                    </div>
                    <div className="bg-badge-konkurs-bg flex h-10 items-center gap-3 rounded">
                      <div className="bg-badge-konkurs-text h-full w-2 rounded-l"></div>
                      <span className="font-ui-small text-badge-konkurs-text">
                        Olimpiada Matematyczna
                      </span>
                    </div>
                    <div className="bg-badge-kulturalny-bg flex h-10 items-center gap-3 rounded">
                      <div className="h-full w-2 rounded-l bg-[#9c27b0]"></div>
                      <span className="font-ui-small text-badge-kulturalny-text">
                        Szkolne Jasełka
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-primary-fixed absolute -right-6 -bottom-6 h-32 w-32 rounded-full opacity-50 blur-3xl"></div>
                <div className="bg-badge-wycieczka-bg absolute -top-6 -left-6 h-40 w-40 rounded-full opacity-50 blur-3xl"></div>
              </div>
            </div>
          </section>

          <section className="bg-background flex h-full w-full flex-col items-center justify-center gap-12 p-8 pt-28 md:p-20">
            <div className="flex w-full flex-col gap-4">
              <h2 className="text-3xl font-bold tracking-tight">
                Nadchodzące wydarzenia
              </h2>
              <div className="flex items-center justify-between gap-2">
                <p className="text-muted-foreground">
                  Nie przegap najważniejszych dat w kalendarzu szkolnym.
                </p>
                <a
                  className="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-medium transition-colors"
                  href="#"
                >
                  Zobacz wszystkie
                  <TbArrowRight />
                </a>
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="flex flex-col transition-shadow duration-200 hover:shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <Badge
                      style={{
                        backgroundColor: "var(--color-badge-konkurs-bg)",
                        color: "var(--color-badge-konkurs-text)",
                      }}
                      className="border-none text-[10px] tracking-widest uppercase hover:bg-(--color-badge-konkurs-bg)"
                    >
                      Konkurs
                    </Badge>
                    <div className="flex flex-col items-end text-right">
                      <span className="text-2xl leading-none font-bold">
                        15
                      </span>
                      <span className="text-muted-foreground text-sm">Mar</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-xl leading-tight">
                    Wojewódzka Olimpiada Informatyczna
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <TbClock className="shrink-0 text-lg" />
                    09:00 - 14:00
                  </div>
                  <div className="flex items-center gap-2">
                    <TbMapPin className="shrink-0 text-lg" />
                    Sala Komputerowa 104
                  </div>
                </CardContent>
                <CardFooter className="mt-auto flex gap-3 pt-4">
                  <Button className="flex-1">Zapisz się</Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="text-muted-foreground shrink-0"
                  >
                    <TbInfoCircle className="text-xl" />
                  </Button>
                </CardFooter>
              </Card>

              <Card className="flex flex-col transition-shadow duration-200 hover:shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <Badge
                      style={{
                        backgroundColor: "var(--color-badge-wycieczka-bg)",
                        color: "var(--color-badge-wycieczka-text)",
                      }}
                      className="border-none text-[10px] tracking-widest uppercase hover:bg-(--color-badge-wycieczka-bg)"
                    >
                      Wycieczka
                    </Badge>
                    <div className="flex flex-col items-end text-right">
                      <span className="text-2xl leading-none font-bold">
                        22
                      </span>
                      <span className="text-muted-foreground text-sm">Mar</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-xl leading-tight">
                    Wyjazd do Centrum Nauki Kopernik
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <TbClock className="shrink-0 text-lg" />
                    07:30 - 18:00
                  </div>
                  <div className="flex items-center gap-2">
                    <TbMapPin className="shrink-0 text-lg" />
                    Zbiórka: Parking szkolny
                  </div>
                </CardContent>
                <CardFooter className="mt-auto flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="text-primary border-primary hover:bg-primary/10 flex-1"
                  >
                    Szczegóły
                  </Button>
                </CardFooter>
              </Card>

              <Card className="flex flex-col transition-shadow duration-200 hover:shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <Badge
                      style={{
                        backgroundColor: "var(--color-badge-zebranie-bg)",
                        color: "var(--color-badge-zebranie-text)",
                      }}
                      className="border-none text-[10px] tracking-widest uppercase hover:bg-(--color-badge-zebranie-bg)"
                    >
                      Zebranie
                    </Badge>
                    <div className="flex flex-col items-end text-right">
                      <span className="text-2xl leading-none font-bold">
                        05
                      </span>
                      <span className="text-muted-foreground text-sm">Kwi</span>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-xl leading-tight">
                    Wywiadówka semestralna dla klas 1-3
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <TbClock className="shrink-0 text-lg" />
                    17:00 - 19:00
                  </div>
                  <div className="flex items-center gap-2">
                    <TbMapPin className="shrink-0 text-lg" />
                    Sale lekcyjne wg harmonogramu
                  </div>
                </CardContent>
                <CardFooter className="mt-auto flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="text-primary border-primary hover:bg-primary/10 flex-1"
                  >
                    Harmonogram sal
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          <section className="border-border mx-auto w-full border-y bg-white px-8 py-24 md:px-20">
            <div className="mb-16 text-center">
              <h2 className="text-foreground mb-4 text-3xl font-bold tracking-tight">
                Jak to działa?
              </h2>
              <p className="text-muted-foreground mx-auto max-w-2xl">
                Zarządzanie wydarzeniami nigdy nie było prostsze. Wystarczą trzy
                proste kroki.
              </p>
            </div>
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
              <div className="bg-border absolute top-12 right-1/6 left-1/6 z-0 hidden h-0.5 md:block"></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="bg-card border-primary mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 shadow-sm">
                  <TbLogin className="text-primary text-[40px]" />
                </div>
                <h3 className="text-foreground mb-2 text-xl font-semibold">
                  1. Zaloguj się
                </h3>
                <p className="text-muted-foreground text-sm">
                  Użyj swojego szkolnego konta, aby uzyskać dostęp do
                  dedykowanego panelu.
                </p>
              </div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="bg-card border-primary mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 shadow-sm">
                  <TbWorldSearch className="text-primary text-[40px]" />
                </div>
                <h3 className="text-foreground mb-2 text-xl font-semibold">
                  2. Przeglądaj
                </h3>
                <p className="text-muted-foreground text-sm">
                  Filtruj wydarzenia po typie, dacie lub sali. Znajdź to, co Cię
                  interesuje.
                </p>
              </div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="bg-card border-primary mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 shadow-sm">
                  <TbUserCheck className="text-primary text-[40px]" />
                </div>
                <h3 className="text-foreground mb-2 text-xl font-semibold">
                  3. Zapisz się
                </h3>
                <p className="text-muted-foreground text-sm">
                  Zarezerwuj miejsce jednym kliknięciem i dodaj wydarzenie do
                  kalendarza.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Home;
