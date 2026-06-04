"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signInAction } from "@/lib/actions/auth.actions";
import { cn } from "@/lib/utils";
import { TbLoader, TbSchool } from "react-icons/tb";

// Schemat walidacji logowania
const loginSchema = z.object({
  identifier: z.string().min(1, "Podaj e-mail lub login"),
  password: z.string().min(1, "Podaj hasło"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

// Strona logowania
const LoginPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [globalError, setGlobalError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  // Obsluga wysyłania danych logowania
  const onSubmit = async (data: LoginFormValues) => {
    setGlobalError(null);
    startTransition(async () => {
      console.log("Sending form data:", data);
      const res = await signInAction(data);
      console.log("API Response:", res);

      if (!res.status) {
        setGlobalError(res.message);
      } else {
        router.push("/events");
      }
    });
  };

  return (
    <div className="bg-background flex min-h-screen items-center justify-center p-6">
      <div className="border-border flex w-full max-w-[400px] flex-col items-center gap-0 rounded-2xl border bg-white px-8 pt-10 pb-8 shadow-[0_4px_24px_0_rgba(0,0,0,0.08)]">
        <div className="mb-4.5 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#3a7fc1]">
          <TbSchool className="h-7 w-7 stroke-[1.75] text-white" />
        </div>

        <p className="text-foreground mb-7 text-center text-[15px] font-normal">
          Zaloguj się do Evently
        </p>

        <form
          id="login-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex w-full flex-col gap-4"
        >
          {globalError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-center text-xs font-semibold text-red-600">
              {globalError}
            </div>
          )}

          <div className="flex w-full flex-col gap-1.5">
            <Label
              htmlFor="identifier"
              className="text-foreground text-sm leading-none font-medium"
            >
              E-mail lub login
            </Label>
            <Input
              id="identifier"
              type="text"
              placeholder="Wprowadź swój identyfikator"
              className={cn(
                "border-border text-foreground h-10.5 rounded-lg bg-white text-[15px] placeholder:text-[15px] placeholder:text-[#b0b8bf]",
                errors.identifier && "border-red-500",
              )}
              aria-invalid={!!errors.identifier}
              autoComplete="username"
              {...register("identifier")}
              defaultValue="jan.kowalski@szkola.pl"
            />
            {errors.identifier && (
              <span className="mt-0.5 text-xs text-red-500">
                {errors.identifier.message}
              </span>
            )}
          </div>

          <div className="flex w-full flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="password"
                className="text-foreground text-sm leading-none font-medium"
              >
                Hasło
              </Label>
              <a
                href="/auth/forgot-password"
                className="text-[13px] font-medium text-[#3a7fc1] no-underline transition-colors duration-150 hover:text-[#2c6097] hover:underline"
              >
                Zapomniałeś hasła?
              </a>
            </div>

            <div className="relative w-full">
              <Input
                id="password"
                className={cn(
                  "border-border text-foreground h-10.5 rounded-lg bg-white pr-11 text-[15px] placeholder:text-[15px] placeholder:text-[#b0b8bf]",
                  errors.password && "border-red-500",
                )}
                aria-invalid={!!errors.password}
                autoComplete="current-password"
                {...register("password")}
                type={showPassword ? "text" : "password"}
                defaultValue="haslo1234"
              />
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 flex -translate-y-1/2 cursor-pointer items-center justify-center border-none bg-transparent p-0 leading-none transition-colors duration-150"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
              >
                {showPassword ? (
                  <EyeOff className="h-4.5 w-4.5" />
                ) : (
                  <Eye className="h-4.5 w-4.5" />
                )}
              </button>
            </div>
            {errors.password && (
              <span className="mt-0.5 text-xs text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>

          <Button
            type="submit"
            id="login-submit-btn"
            disabled={isPending}
            className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-lg text-[15px] font-medium text-white transition-[background-color,opacity] duration-200 hover:enabled:!bg-[#2c6097] disabled:!opacity-65"
          >
            {isPending ? (
              <>
                <TbLoader className="animate-spin" />
                Logowanie
              </>
            ) : (
              <>Zaloguj się</>
            )}
          </Button>
        </form>

        <div className="bg-border my-6 h-px w-full" />

        <p className="text-foreground m-0 text-center text-sm">
          Nie masz konta?{" "}
          <a
            href="/auth/contact-admin"
            className="font-semibold text-[#3a7fc1] no-underline transition-colors duration-150 hover:text-[#2c6097] hover:underline"
          >
            Zapytaj administratora szkoły
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
