
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  PlusCircle,
  Ticket,
  Compass,
  LogOut,
  Zap,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/context/auth-context";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "My Events",
        href: "/dashboard/my-events",
        icon: CalendarDays,
      },
      {
        label: "Create Event",
        href: "/dashboard/create-event",
        icon: PlusCircle,
      },
    ],
  },
  {
    title: "DISCOVER",
    items: [
      {
        label: "My Bookings",
        href: "/dashboard/my-bookings",
        icon: Ticket,
      },
      {
        label: "Explore Events",
        href: "/events",
        icon: Compass,
      },
    ],
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    router.push("/login");
  };

  return (
    <aside className="flex min-h-screen w-full flex-col border-r border-white/[0.07] bg-[#0b1020] text-white md:sticky md:top-0 md:h-screen md:w-[270px] md:shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-white/[0.07] px-6 py-7">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30">
          <Zap size={23} fill="white" />
        </div>

        <div>
          <h1 className="text-xl font-extrabold tracking-tight">
            Event<span className="text-indigo-400">Hive</span>
          </h1>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
            Event Management
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-8">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.2em] text-gray-500">
              {group.title}
            </p>

            <div className="space-y-1.5">
              {group.items.map((item) => {
                const Icon = item.icon;

                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center justify-between rounded-xl px-3.5 py-3 transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600/25 to-violet-600/10 text-indigo-300 ring-1 ring-indigo-500/20"
                        : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        size={19}
                        className={
                          isActive
                            ? "text-indigo-400"
                            : "text-gray-500 group-hover:text-indigo-300"
                        }
                      />

                      <span className="text-sm font-medium">
                        {item.label}
                      </span>
                    </span>

                    {isActive && (
                      <ChevronRight size={16} className="text-indigo-400" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile */}
      <div className="border-t border-white/[0.07] p-4">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {user?.name || "User"}
            </p>
            <p className="mt-0.5 text-xs capitalize text-gray-500">
              {user?.role || "Member"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
