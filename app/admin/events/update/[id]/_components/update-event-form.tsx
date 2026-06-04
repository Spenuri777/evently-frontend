"use client";
import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EventType } from "@/types";
import { Event } from "@/types/event";
import { updateEvent } from "@/lib/actions/events.actions";
import { useRouter } from "next/navigation";

export const updateEventSchema = z.object({
  title: z
    .string({ error: "Tytuł jest wymagany" })
    .min(1, "Tytuł jest wymagany")
    .max(255, "Tytuł może mieć maksymalnie 255 znaków"),

  description: z.string({ error: "Opis jest wymagany" }).min(1, "Opis jest wymagany"),

  type: z.enum(EventType, {
    error: "Typ jest wymagany",
  }),

  date: z
    .string({ error: "Data jest wymagana" })
    .min(1, "Data jest wymagana")
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Nieprawidłowy format daty",
    }),

  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
      message: "Godzina musi być w formacie HH:mm",
    }),

  location: z
    .string()
    .min(1, "Lokalizacja jest wymagana")
    .max(255, "Lokalizacja może mieć maksymalnie 255 znaków")
    .optional(),

  participant_limit: z
    .string()
    .transform((value) => (value === "" ? "" : Number(value)))
    .refine((value) => !isNaN(Number(value)), {
      message: "Expected number, received string",
    }),

  organizer: z
    .string().optional(),
});

interface UpdateEventFormProps {
  userName: string;
  event: Event;
}

export default function UpdateEventForm({ userName, event }: UpdateEventFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();
  const form = useForm<z.input<typeof updateEventSchema>>({
    resolver: zodResolver(updateEventSchema),
    defaultValues: {
      title: event.title,
      description: event.description,
      type: event.type,
      date: event.date,
      time: event.time ? event.time.slice(0, 5) : "",
      location: event.location || "",
      participant_limit: String(event.participant_limit || 0),
    },
  });

  const onSubmit = async (data: z.infer<typeof updateEventSchema>) => {
    startTransition(async () => {
      const { organizer, ...payload } = data;
      
      // Upewnij sie, ze limit uczestnikow jest liczba lub undefined
      const cleanPayload = {
        ...payload,
        participant_limit: typeof payload.participant_limit === "number" ? payload.participant_limit : undefined
      };

      const res = await updateEvent(event.id, cleanPayload);
      if (res.status) {
        toast.success(res.message, {
          style: {
            background: "#ecfdf3",
            color: "#008a2e",
            borderColor: "#c0fcd9",
          },
        });
        router.push("/admin/events");
      } else {
        toast.error(res.message, {
          style: {
            background: "#fff0f0",
            color: "#e50000",
            borderColor: "#ffe0e1",
          },
        });
      }
    });
  };

  return (
    <Card className="w-full max-w-[550px] mx-auto bg-white shadow-[0_24px_60px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.02)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.3),0_8px_24px_rgba(0,0,0,0.2)] text-sm">
      <CardHeader>
        <CardTitle className="text-[22px] font-semibold">
          Edytuj wydarzenie
        </CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="py-4">
        <form id="form-update-event" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="gap-4">
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-title">Tytuł wydarzenia</FieldLabel>
                  <Input
                    {...field}
                    id="form-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Wprowadź tytuł"
                    autoComplete="off"
                    className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-red-500" />
                  )}
                </Field>
              )}
            />
            <div className="flex gap-4">
              <Controller
                name="type"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-1/2">
                    <FieldLabel htmlFor="form-type">Typ wydarzenia</FieldLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger 
                        id="form-type" 
                        aria-invalid={fieldState.invalid}
                        className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8 w-full"
                      >
                        <SelectValue placeholder="Wybierz typ" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-slate-200">
                        {Object.values(EventType).map((type) => (
                          <SelectItem key={type} value={type} className="text-sm">
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-500" />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="date"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-1/2">
                    <FieldLabel htmlFor="form-date">Data</FieldLabel>
                    <Input
                      {...field}
                      id="form-date"
                      aria-invalid={fieldState.invalid}
                      placeholder="Wprowadź datę"
                      autoComplete="off"
                      type="date"
                      className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8 w-full"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-500" />
                    )}
                  </Field>
                )}
              />
            </div>
            <div className="flex gap-4">
              <Controller
                name="time"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-1/2">
                    <FieldLabel htmlFor="form-time">Godzina</FieldLabel>
                    <Input
                      {...field}
                      id="form-time"
                      aria-invalid={fieldState.invalid}
                      placeholder="Wprowadź godzinę"
                      autoComplete="off"
                      type="time"
                      className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8 w-full"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-500" />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="location"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-1/2">
                    <FieldLabel htmlFor="form-location">Lokalizacja</FieldLabel>
                    <Input
                      {...field}
                      id="form-location"
                      aria-invalid={fieldState.invalid}
                      placeholder="Wprowadź lokalizację"
                      autoComplete="off"
                      type="text"
                      className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8 w-full"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-500" />
                    )}
                  </Field>
                )}
              />
            </div>
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-description">Opis</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-description"
                      placeholder="Wprowadź opis"
                      rows={4}
                      className="min-h-16 resize-none aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm"
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums text-xs">
                        {(field.value || "").length} znaków
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-red-500" />
                  )}
                </Field>
              )}
            />
            <div className="flex gap-4">
              <Controller
                name="participant_limit"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-1/2">
                    <FieldLabel htmlFor="form-participant-limit">
                      Limit uczestników
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-participant-limit"
                      aria-invalid={fieldState.invalid}
                      placeholder="Podaj limit"
                      autoComplete="off"
                      min={0}
                      type="number"
                      className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8 w-full"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-500" />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="organizer"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-1/2">
                    <FieldLabel htmlFor="form-organizer">
                      Organizator
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-organizer"
                      aria-invalid={fieldState.invalid}
                      placeholder="Wprowadź organizatora"
                      autoComplete="off"
                      className="aria-invalid:border-red-500 aria-invalid:ring-red-500/20 text-sm h-8 w-full"
                      disabled={true}
                      value={userName}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-500" />
                    )}
                  </Field>
                )}
              />
            </div>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="py-4">
        <Field orientation="horizontal" className="justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            className="bg-white text-sm h-8 px-4"
            disabled={isPending}
          >
            Resetuj
          </Button>
          <Button
            type="submit"
            form="form-update-event"
            className="bg-chart-1 hover:bg-chart-1/90 text-sm h-8 px-4"
            disabled={isPending}
          >
            {isPending ? "Zapisywanie..." : "Zapisz zmiany"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
