import Link from "next/link";
import { getAllEvents } from "@/services/event.service";
import { Event } from "@/types/event";
import EventCard from "@/components/shared/event-card";
import Navbar from "@/components/shared/navbar";

export default async function HomePage() {
  let events: Event[] = [];

  try {
    const response = await getAllEvents();
    events = response.data || [];
  } catch (error) {
    console.error("Failed to fetch events:", error);
  }

  const featuredEvents = events.slice(0, 6);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-semibold uppercase tracking-widest text-blue-200">
            Welcome to EventHive
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Discover Events.
            <br />
            Create Memories.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-blue-100">
            Find exciting events, book your tickets, and be part of
            unforgettable experiences.
          </p>

          <Link
            href="/events"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Explore Events
          </Link>
        </div>
      </section>

      {/* Featured Events */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-blue-600">Discover</p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Featured Events
            </h2>

            <p className="mt-2 text-gray-500">
              Explore events happening around you.
            </p>
          </div>

          <Link
            href="/events"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            View All Events →
          </Link>
        </div>

        {featuredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border bg-white py-16 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              No Events Available
            </h3>

            <p className="mt-2 text-gray-500">
              Please check back later for upcoming events.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
