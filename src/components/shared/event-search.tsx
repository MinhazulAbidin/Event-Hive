"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface EventSearchProps {
  initialSearch: string;
}

export default function EventSearch({ initialSearch }: EventSearchProps) {
  const [search, setSearch] = useState(initialSearch);
  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = search.trim();

    router.push(
      query ? `/events?search=${encodeURIComponent(query)}` : "/events",
    );
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-blue-950/30 backdrop-blur-xl sm:flex-row"
    >
      <div className="flex flex-1 items-center gap-3 px-3">
        <Search className="h-5 w-5 shrink-0 text-blue-400" />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search events by title or description..."
          className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-500"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3 font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20"
      >
        Search Events
      </button>
    </form>
  );
}
