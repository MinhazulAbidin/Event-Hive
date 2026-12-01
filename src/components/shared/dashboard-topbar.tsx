
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, Search, Command } from "lucide-react";
import { useAuth } from "@/context/auth-context";

const pageTitles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/my-events": "My Events",
  "/dashboard/create-event": "Create Event",
  "/dashboard/my-bookings": "My Bookings",
};

export default function DashboardTopbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  const title =
    pageTitles[pathname] ||
    (pathname.startsWith("/dashboard/edit-event")
      ? "Edit Event"
      : "Dashboard");

  return (
    <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between gap-4 border-b border-white/[0.07] bg-[#080b16]/85 px-5 backdrop-blur-2xl md:px-8">
      <div>
        <p className="hidden text-xs font-medium text-gray-500 sm:block">
          Workspace / {title}
        </p>

        <h1 className="mt-1 text-xl font-bold tracking-tight text-white">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="relative hidden w-64 lg:block">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            placeholder="Search anything..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-xl border border-white/[0.08] bg-white/[0.04] pl-10 pr-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-indigo-500/50 focus:bg-white/[0.06]"
          />

          <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-gray-600">
            <Command size={12} />
            <span className="text-[10px]">K</span>
          </div>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-gray-400 transition hover:border-indigo-500/30 hover:text-white"
        >
          <Bell size={18} />

          <span className="absolute right-2.5 top-2 h-1.5 w-1.5 rounded-full bg-indigo-400 ring-2 ring-[#080b16]" />
        </button>

        <div className="hidden h-8 w-px bg-white/10 sm:block" />

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="max-w-[130px] truncate text-sm font-semibold text-white">
              {user?.name || "User"}
            </p>
            <p className="text-[11px] capitalize text-gray-500">
              {user?.role || "Member"}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/20">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
        </div>
      </div>
    </header>
  );
}
