"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Ticket,
  Users,
  Plus,
  ArrowUpRight,
  MapPin,
  Clock3,
  Sparkles,
  Compass,
} from "lucide-react";
import { toast } from "sonner";

import ProtectedRoute from "@/components/shared/protected-route";
import axiosInstance from "@/lib/axios";
import { useAuth } from "@/context/auth-context";
import { Event } from "@/types/event";

function DashboardOverview() {
  const { user } = useAuth();

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axiosInstance.get("/events");

        const allEvents: Event[] = response.data.data || [];

        const myEvents = allEvents.filter(
          (event) => event.organizer_id === user?.id,
        );

        setEvents(myEvents);
      } catch (error) {
        console.error(error);
        toast.error("Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchEvents();
    }
  }, [user?.id]);

  const totalEvents = events.length;

  const availableSeats = events.reduce(
    (total, event) => total + Number(event.available_seats || 0),
    0,
  );

  const totalCapacity = events.reduce(
    (total, event) => total + Number(event.total_seats || 0),
    0,
  );

  const stats = [
    {
      label: "Total Events",
      value: totalEvents,
      icon: CalendarDays,
      color: "from-indigo-500 to-blue-500",
      glow: "shadow-indigo-500/10",
    },
    {
      label: "Available Seats",
      value: availableSeats,
      icon: Ticket,
      color: "from-violet-500 to-purple-500",
      glow: "shadow-purple-500/10",
    },
    {
      label: "Total Capacity",
      value: totalCapacity,
      icon: Users,
      color: "from-cyan-500 to-blue-500",
      glow: "shadow-cyan-500/10",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-none space-y-10">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-[28px] border border-indigo-400/15 bg-gradient-to-br from-[#171c3b] via-[#11152c] to-[#17112d] p-7 md:p-10">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-indigo-500/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-purple-500/15 blur-[100px]" />

        <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-semibold text-indigo-300">
              <Sparkles size={14} />
              ORGANIZER WORKSPACE
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
                {user?.name || "Organizer"}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
              Manage your events, monitor seat availability, and create
              memorable experiences for your community.
            </p>
          </div>

          <Link
            href="/dashboard/create-event"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#11152c] shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            <Plus size={19} />
            Create New Event
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -bottom-4 right-12 hidden rotate-12 text-white/[0.035] md:block">
          <CalendarDays size={190} />
        </div>
      </section>

      {/* Section Heading */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Workspace Overview</h2>
            <p className="mt-1 text-sm text-gray-500">
              Your event performance at a glance
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.03]"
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
                  className={`group relative min-h-[165px] overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#151d32] via-[#101626] to-[#111426] p-7 shadow-xl ${stat.glow} transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400/30 hover:shadow-2xl`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-400">
                        {stat.label}
                      </p>

                      <h3 className="mt-5 text-4xl font-extrabold tracking-tight text-white">
                        {stat.value.toLocaleString()}
                      </h3>
                    </div>

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} shadow-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                    >
                      <Icon size={22} className="text-white" />
                    </div>
                  </div>

                  <div className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-indigo-500/[0.06] blur-2xl transition group-hover:bg-indigo-500/15" />
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Events */}
      <section>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-white">Recent Events</h2>
            <p className="mt-1 text-sm text-gray-500">
              Your latest created events
            </p>
          </div>

          <Link
            href="/dashboard/my-events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
          >
            View All Events
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="h-48 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.03]" />
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <CalendarDays className="mx-auto mb-4 text-gray-600" size={40} />

            <h3 className="text-lg font-bold text-white">
              No events created yet
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Start building your event portfolio today.
            </p>

            <Link
              href="/dashboard/create-event"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <Plus size={17} />
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101626]">
            <div className="divide-y divide-white/[0.06]">
              {events.slice(0, 5).map((event) => (
                <div
                  key={event.id}
                  className="group flex flex-col justify-between gap-5 p-5 transition hover:bg-white/[0.025] sm:flex-row sm:items-center md:px-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-bold text-white transition group-hover:text-indigo-300">
                        {event.title}
                      </h3>

                      <span className="rounded-md border border-indigo-400/15 bg-indigo-500/10 px-2 py-1 text-[10px] font-semibold capitalize tracking-wide text-indigo-300">
                        {event.category}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} className="text-indigo-400" />
                        {new Date(event.date).toLocaleDateString()}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-purple-400" />
                        {event.location}
                      </span>

                      <span className="font-semibold text-emerald-400">
                        {Number(event.price) === 0
                          ? "Free Event"
                          : `৳${Number(event.price).toLocaleString()}`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">
                        {Number(event.available_seats).toLocaleString()}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Seats available
                      </p>
                    </div>

                    <Link
                      href={`/dashboard/edit-event/${event.id}`}
                      className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-gray-300 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300"
                    >
                      Manage
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/dashboard/create-event"
          className="group flex items-center justify-between rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.06] p-5 transition hover:border-indigo-400/40 hover:bg-indigo-500/10"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
              <Plus size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">Create an Event</h3>
              <p className="mt-1 text-xs text-gray-500">
                Launch your next experience
              </p>
            </div>
          </div>

          <ArrowUpRight
            size={19}
            className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-400"
          />
        </Link>

        <Link
          href="/events"
          className="group flex items-center justify-between rounded-2xl border border-purple-500/20 bg-purple-500/[0.06] p-5 transition hover:border-purple-400/40 hover:bg-purple-500/10"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
              <Compass size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">Explore Events</h3>
              <p className="mt-1 text-xs text-gray-500">
                Discover what's happening
              </p>
            </div>
          </div>

          <ArrowUpRight
            size={19}
            className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
          />
        </Link>
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["organizer"]}>
      <DashboardOverview />
    </ProtectedRoute>
  );
}
