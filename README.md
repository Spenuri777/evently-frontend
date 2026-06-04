# Evently - School Event Management System (Frontend)

**Evently** is a modern web application designed to plan, organize, and participate in school activities. It aggregates all competitions, excursions, meetings, and cultural events into a single, clean schedule.

The project is built using **Next.js** (App Router), **TypeScript**, **shadcn/ui**, and **Tailwind CSS**.

---

## 🚀 Key Features

### For Students

- **Browse Events**: Calendar and list view of school events categorized by type (competitions, trips, assemblies, etc.).
- **Filtering & Searching**: search by event type, date, text queries, and a custom filter to display registered events.
- **Event Registration**: Quick sign-up and unsubscribe capabilities with slot limits.
- **Event Rating**: A 5-star rating system for completed or attended events.

### For Teachers & Administrators (Admin Panel)

- **Main Dashboard**:
  - Overview of key metrics (total events, total registrations, average ratings).
  - Upcoming events list for the next 7 days.
  - Summaries of recently added and most popular events (with registration bars).
- **Event Management**: CRUD operations (add, edit, delete school events).
- **Participant Management**: View participant list for each event and allow administrators to remove participants if necessary.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Library**: [ShadcnUI](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Forms & Validation**: `react-hook-form` + `zod` + `@hookform/resolvers`
