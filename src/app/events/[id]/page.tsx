import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Ticket,
  Users,
  UserRound,
  Mail,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { getSingleEvent } from "@/services/event.service";
import { Event } from "@/types/event";
import Navbar from "@/components/shared/navbar";

interface EventDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EventDetailsPage({
  params,
}: EventDetailsPageProps) {
  const { id } = await params;

  let event: Event;

  try {
    const response = await getSingleEvent(id);
    event = response.data;
  } catch (error) {
    console.error("Failed to fetch event:", error);
    notFound();
  }

  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = new Date(event.date).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const price = Number(event.price);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b18] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative border-b border-white/10 bg-gradient-to-br from-[#14204a] via-[#11112d] to-[#080b18]">
        <div className="pointer-events-none absolute -left-32 -top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-20">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Events
          </Link>

          <div className="mt-12 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                {event.category}
              </span>

              <span className="flex items-center gap-2 text-sm text-slate-400">
                <Sparkles size={15} className="text-purple-400" />
                EventHive Experience
              </span>
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {event.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              {event.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-blue-400" />
                {formattedDate}
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-purple-400" />
                {event.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-16 lg:grid-cols-3">
        {/* Event Information */}
        <div className="space-y-8 lg:col-span-2">
          {/* Overview */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-7 backdrop-blur-xl md:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Sparkles size={21} />
              </span>

              <div>
                <p className="text-sm text-slate-400">Event Overview</p>
                <h2 className="text-xl font-bold">About this event</h2>
              </div>
            </div>

            <p className="mt-7 whitespace-pre-line text-sm leading-8 text-slate-400 md:text-base">
              {event.description}
            </p>
          </div>

          {/* Event Information Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6">
              <CalendarDays className="mb-4 text-blue-400" size={24} />

              <p className="text-sm text-slate-500">Event Date</p>

              <h3 className="mt-2 font-semibold text-white">{formattedDate}</h3>

              <p className="mt-1 text-sm text-slate-400">{formattedTime}</p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6">
              <MapPin className="mb-4 text-purple-400" size={24} />

              <p className="text-sm text-slate-500">Event Location</p>

              <h3 className="mt-2 font-semibold text-white">
                {event.location}
              </h3>

              <p className="mt-1 text-sm text-slate-400">Event venue</p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6">
              <Users className="mb-4 text-emerald-400" size={24} />

              <p className="text-sm text-slate-500">Total Capacity</p>

              <h3 className="mt-2 font-semibold text-white">
                {event.total_seats} Seats
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Total event capacity
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-6">
              <Ticket className="mb-4 text-amber-400" size={24} />

              <p className="text-sm text-slate-500">Available Tickets</p>

              <h3 className="mt-2 font-semibold text-white">
                {event.available_seats} Seats
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Tickets currently available
              </p>
            </div>
          </div>

          {/* Organizer */}
          {event.organizer && (
            <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-7 md:p-9">
              <p className="text-sm font-medium text-slate-400">Organized By</p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold">
                  {event.organizer.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-lg font-bold">{event.organizer.name}</h3>

                  <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                    <Mail size={14} />
                    {event.organizer.email}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Ticket Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-8 rounded-3xl border border-white/10 bg-gradient-to-b from-[#172448] to-[#101529] p-7 shadow-2xl shadow-black/20">
            <span className="text-sm font-medium text-slate-400">
              Ticket Price
            </span>

            <h2 className="mt-3 text-4xl font-bold">
              {price === 0 ? "Free" : `৳${price.toLocaleString("en-US")}`}
            </h2>

            <p className="mt-2 text-sm text-slate-400">Per ticket</p>

            <div className="my-7 h-px bg-white/10" />

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Availability</span>

                <span className="font-semibold text-emerald-400">
                  {event.available_seats > 0 ? "Available" : "Sold Out"}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Remaining Seats</span>

                <span className="font-semibold text-white">
                  {event.available_seats}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Category</span>

                <span className="font-semibold capitalize text-white">
                  {event.category}
                </span>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-blue-400/20 bg-blue-400/5 p-4">
              <p className="text-sm leading-6 text-blue-200">
                Ready to experience something amazing? Book your ticket and be
                part of this event.
              </p>
            </div>

            <button
              disabled
              className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 font-semibold text-white opacity-70"
            >
              Booking Coming Soon
              <ArrowUpRight size={18} />
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              Booking functionality will be available soon.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
