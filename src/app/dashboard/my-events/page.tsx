"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Ticket,
  Plus,
  ArrowUpRight,
  Clock3,
  Trash2,
  Users,
  Search,
  Pencil,
  Eye,
  Sparkles,
  CalendarCheck,
} from "lucide-react";
import { toast } from "sonner";

import ProtectedRoute from "@/components/shared/protected-route";
import axiosInstance from "@/lib/axios";
import { useAuth } from "@/context/auth-context";
import { Event } from "@/types/event";

function MyEventsContent() {
  const { user } = useAuth();

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const response = await axiosInstance.get("/events");

        const allEvents: Event[] = response.data.data || [];

        const myEvents = allEvents.filter(
          (event) => event.organizer_id === user?.id,
        );

        setEvents(myEvents);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load your events");
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchMyEvents();
    }
  }, [user?.id]);
  const handleDeleteEvent = async (eventId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      await axiosInstance.delete(`/events/${eventId}`);

      setEvents((prev) => prev.filter((event) => event.id !== eventId));

      toast.success("Event deleted successfully!");
    } catch (error: any) {
      console.error(error);

      toast.error(error.response?.data?.message || "Failed to delete event");
    }
  };

  const filteredEvents = events.filter((event) =>
    `${event.title} ${event.category} ${event.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const totalSeats = events.reduce(
    (sum, event) => sum + Number(event.total_seats || 0),
    0,
  );

  const availableSeats = events.reduce(
    (sum, event) => sum + Number(event.available_seats || 0),
    0,
  );

  const stats = [
    {
      label: "Total Events",
      value: events.length,
      icon: CalendarDays,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
    },
    {
      label: "Total Capacity",
      value: totalSeats,
      icon: Users,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Available Seats",
      value: availableSeats,
      icon: Ticket,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
  ];

  return (
    <div className="mx-auto w-full space-y-9">
      {/* Page Header */}
      <section className="relative overflow-hidden rounded-[28px] border border-indigo-400/15 bg-gradient-to-br from-[#1a2045] via-[#121831] to-[#21143c] p-7 shadow-2xl shadow-indigo-950/20 md:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1.5 text-[11px] font-bold tracking-wider text-indigo-300">
              <Sparkles size={13} />
              EVENT MANAGEMENT
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              My Events
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Manage your events, monitor seat availability, and keep everything
              organized from one place.
            </p>
          </div>

          <Link
            href="/dashboard/create-event"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#11152c] shadow-xl transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            <Plus size={19} />
            Create New Event
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-white">Event Overview</h2>
          <p className="mt-1 text-sm text-gray-500">
            A quick summary of your event portfolio
          </p>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.03]"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#151d32] to-[#101626] p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-400">
                        {stat.label}
                      </p>

                      <h3 className="mt-4 text-3xl font-extrabold text-white">
                        {stat.value.toLocaleString()}
                      </h3>
                    </div>

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color} transition group-hover:scale-110`}
                    >
                      <Icon size={22} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Event List */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="text-lg font-bold text-white">
              Your Event Collection
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {loading
                ? "Loading your events..."
                : `${events.length} event${events.length !== 1 ? "s" : ""} created`}
            </p>
          </div>

          <div className="relative w-full md:max-w-[320px]">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search your events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 w-full rounded-xl border border-white/[0.08] bg-[#101626] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-indigo-500/50"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.03]"
              />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-20 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
              {events.length === 0 ? (
                <CalendarCheck size={30} />
              ) : (
                <Search size={30} />
              )}
            </div>

            <h3 className="text-xl font-bold text-white">
              {events.length === 0
                ? "No Events Created Yet"
                : "No Matching Events"}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              {events.length === 0
                ? "Your event collection is empty. Create your first event and start building memorable experiences."
                : "We couldn't find any events matching your search. Try another title, category, or location."}
            </p>

            {events.length === 0 && (
              <Link
                href="/dashboard/create-event"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                <Plus size={18} />
                Create Your First Event
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101626] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:shadow-2xl hover:shadow-indigo-950/20"
              >
                {/* Card Header */}
                <div className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-[#1b2750] via-[#171b3c] to-[#24163d] px-6 py-6">
                  <div className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full bg-indigo-500/20 blur-[60px]" />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span className="inline-flex rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                        {event.category}
                      </span>

                      <h3 className="mt-4 line-clamp-2 text-xl font-bold leading-snug text-white transition group-hover:text-indigo-200">
                        {event.title}
                      </h3>
                    </div>

                    <div className="shrink-0 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-right backdrop-blur-xl">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                        Ticket Price
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-white">
                        {Number(event.price) === 0
                          ? "Free"
                          : `৳${Number(event.price).toLocaleString()}`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="mb-6 line-clamp-2 text-sm leading-6 text-gray-400">
                    {event.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] p-3">
                      <CalendarDays
                        size={17}
                        className="shrink-0 text-indigo-400"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500">Event Date</p>
                        <p className="mt-1 truncate text-xs font-semibold text-gray-200">
                          {new Date(event.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] p-3">
                      <MapPin size={17} className="shrink-0 text-purple-400" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500">Location</p>
                        <p className="mt-1 truncate text-xs font-semibold text-gray-200">
                          {event.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] p-3">
                      <Users size={17} className="shrink-0 text-cyan-400" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500">Total Seats</p>
                        <p className="mt-1 text-xs font-semibold text-gray-200">
                          {Number(event.total_seats).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] p-3">
                      <Ticket size={17} className="shrink-0 text-emerald-400" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500">
                          Available Seats
                        </p>
                        <p className="mt-1 text-xs font-semibold text-gray-200">
                          {Number(event.available_seats).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row">
                    <Link
                      href={`/dashboard/edit-event/${event.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-950/30 transition hover:brightness-110"
                    >
                      <Pencil size={15} />
                      Edit Event
                    </Link>

                    <Link
                      href={`/events/${event.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-gray-300 transition hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:text-white"
                    >
                      <Eye size={16} />
                      View Details
                      <ArrowUpRight size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDeleteEvent(event.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-4 py-3 text-sm font-semibold text-red-400 transition hover:border-red-500/40 hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function MyEventsPage() {
  return (
    <ProtectedRoute allowedRoles={["organizer"]}>
      <MyEventsContent />
    </ProtectedRoute>
  );
}
