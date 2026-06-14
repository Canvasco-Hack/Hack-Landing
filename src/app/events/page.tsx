import type { Metadata } from "next";
import EventsClient from "./EventsClient";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Events",
  description: "Workshops, gaming, and cultural events leading up to HackOverflow 4.0.",
  path: "/events",
});

export default function EventsPage() {
  return <EventsClient />;
}
