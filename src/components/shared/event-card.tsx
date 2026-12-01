
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Ticket,
} from "lucide-react";
import { Event } from "@/types/event";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#10172a] shadow-xl shadow-black/20 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/30 hover:shadow-2xl hover:shadow-blue-950/30">

      {/* Visual Header */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-purple-600/30">
        {/* Background Effects */}
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-500/30 blur-3xl transition-transform duration-700 group-hover:scale-150" />

        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-purple-500/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_70%)]" />

        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:32px_32px]" />

        {/* Top Badges */}
        <div className="absolute left-5 top-5">
          <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100 backdrop-blur-xl">
            {event.category}
          </span>
        </div>

        <div className="absolute right-5 top-5 flex items-center gap-2 rounded-xl border border-white/15 bg-black/25 px-3 py-2 text-xs font-medium text-white backdrop-blur-xl">
          <CalendarDays size={14} className="text-blue-300" />
          {formattedDate}
        </div>

        {/* Center Visual */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
            <Ticket
              size={38}
              strokeWidth={1.4}
              className="text-white"
            />
          </div>
        </div>

        {/* Bottom Glow Line */}
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex-1">
          <h2 className="line-clamp-1 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-blue-300">
            {event.title}
          </h2>

          <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-400">
            {event.description}
          </p>

          {/* Event Information */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04]">
                <MapPin size={16} className="text-blue-400" />
              </span>

              <span className="line-clamp-1">{event.location}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04]">
                <Ticket size={16} className="text-purple-400" />
              </span>

              <span>
                {event.available_seats} seats available
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Ticket Price
            </p>

            <p className="mt-1 text-2xl font-bold tracking-tight text-white">
              {event.price === 0 ? "Free" : `৳${event.price}`}
            </p>
          </div>

          <Link
            href={`/events/${event.id}`}
            className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-all duration-300 hover:scale-105 hover:shadow-blue-600/30"
          >
            Explore
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
