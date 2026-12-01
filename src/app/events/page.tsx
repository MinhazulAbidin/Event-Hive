import { getAllEvents } from "@/services/event.service";
import { Event } from "@/types/event";
import EventCard from "@/components/shared/event-card";
import EventSearch from "@/components/shared/event-search";
import Navbar from "@/components/shared/navbar";

interface EventsPageProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const { search } = await searchParams;

  let events: Event[] = [];
  let error = false;

  try {
    const response = await getAllEvents(search);
    events = response.data || [];
  } catch (err) {
    console.error("Failed to fetch events:", err);
    error = true;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b18] text-white">
          <Navbar />
      {/* Hero */}
      <section className="relative border-b border-white/10 bg-gradient-to-br from-[#111b3d] via-[#11112b] to-[#080b18] px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
            Explore the community
          </span>

          <h1 className="mt-8 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Discover events.
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Experience more.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl leading-7 text-slate-400">
            Find exciting experiences, connect with people, and discover events
            that inspire you.
          </p>

          <div className="mt-10 max-w-2xl">
            <EventSearch initialSearch={search || ""} />
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Find your next experience
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              {search ? "Search Results" : "All Events"}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {events.length} events found
            </p>
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-12 text-center">
            <h3 className="text-xl font-semibold text-red-300">
              Unable to load events
            </h3>
            <p className="mt-2 text-slate-400">Please try again later.</p>
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-20 text-center">
            <h3 className="text-2xl font-semibold">No events found</h3>
            <p className="mt-3 text-slate-400">
              Try another search keyword or check back later.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
