import { createFileRoute } from "@tanstack/react-router";
import WorkPage from "@/components/work/WorkPage";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "All work | Favour Edemidiong" },
      { name: "description", content: "Every design collection and client project by Favour Edemidiong: social media, real estate, events, birthdays, book covers and client work." },
    ],
  }),
  component: WorkPage,
});