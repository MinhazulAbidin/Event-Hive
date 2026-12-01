"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Ticket,
  Users,
  DollarSign,
  FileText,
  Sparkles,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/shared/protected-route";
import { useAuth } from "@/context/auth-context";
import { createEvent } from "@/services/event.service";
import { CreateEventPayload } from "@/types/event";

const initialFormData: CreateEventPayload = {
  title: "",
  description: "",
  category: "",
  date: "",
  location: "",
  total_seats: 1,
  price: 0,
};

function CreateEventForm() {
  const router = useRouter();
  const { user } = useAuth();

  const [formData, setFormData] = useState<CreateEventPayload>(initialFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "total_seats" || name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.date ||
      !formData.location.trim()
    ) {
      toast.error("Please complete all required fields");
      return;
    }

    if (new Date(formData.date).getTime() <= Date.now()) {
      toast.error("Event date must be in the future");
      return;
    }

    if (formData.total_seats < 1) {
      toast.error("Total seats must be at least 1");
      return;
    }

    if (formData.price < 0) {
      toast.error("Price cannot be negative");
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
      };

      await createEvent(payload);

      toast.success("Your event has been created successfully!");

      router.push("/dashboard/my-events");
      router.refresh();
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "response" in error) {
        const apiError = error as {
          response?: {
            data?: {
              message?: string;
            };
          };
        };

        toast.error(
          apiError.response?.data?.message || "Failed to create event",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b18] pb-20 text-white">
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="relative mx-auto max-w-5xl px-5 pt-12 sm:px-8">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Sparkles size={14} />
            Organizer Studio
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Create Your{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Event
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Bring people together. Add your event details and publish an
            experience worth remembering.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/20 backdrop-blur-xl"
        >
          <div className="border-b border-white/[0.08] p-6 sm:p-8">
            <div className="mb-7">
              <h2 className="text-xl font-bold">Event Information</h2>
              <p className="mt-2 text-sm text-slate-400">
                Tell attendees what your event is about.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Event Title *
                </label>

                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  maxLength={150}
                  placeholder="e.g. NextGen Developer Conference 2027"
                  value={formData.title}
                  onChange={handleChange}
                  className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Event Description *
                </label>

                <div className="relative">
                  <FileText
                    size={18}
                    className="absolute left-4 top-4 text-slate-500"
                  />

                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    placeholder="Describe your event, activities, speakers and what attendees can expect..."
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-4 text-sm leading-7 text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Event Category *
                </label>

                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="h-14 w-full rounded-xl border border-white/10 bg-[#11182b] px-4 text-sm text-white outline-none transition-all focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  <option value="technology">Technology</option>
                  <option value="business">Business</option>
                  <option value="education">Education</option>
                  <option value="workshop">Workshop</option>
                  <option value="conference">Conference</option>
                  <option value="music">Music</option>
                  <option value="sports">Sports</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-b border-white/[0.08] p-6 sm:p-8">
            <div className="mb-7">
              <h2 className="text-xl font-bold">Date & Location</h2>
              <p className="mt-2 text-sm text-slate-400">
                Choose when and where your event will happen.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="date"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <CalendarDays size={16} className="text-blue-400" />
                  Event Date & Time *
                </label>

                <input
                  id="date"
                  name="date"
                  type="datetime-local"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-all focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10 [color-scheme:dark]"
                />
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <MapPin size={16} className="text-blue-400" />
                  Event Location *
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  placeholder="e.g. Dhaka, Bangladesh"
                  value={formData.location}
                  onChange={handleChange}
                  className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-7">
              <h2 className="text-xl font-bold">Tickets & Capacity</h2>
              <p className="mt-2 text-sm text-slate-400">
                Set your ticket price and available seats.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="total_seats"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <Users size={16} className="text-blue-400" />
                  Total Seats *
                </label>

                <input
                  id="total_seats"
                  name="total_seats"
                  type="number"
                  required
                  min="1"
                  step="1"
                  value={formData.total_seats}
                  onChange={handleChange}
                  className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-all focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="price"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <DollarSign size={16} className="text-blue-400" />
                  Ticket Price (BDT) *
                </label>

                <input
                  id="price"
                  name="price"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-all focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Enter 0 for a free event.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-blue-500/15 bg-blue-500/[0.06] p-5">
              <div className="flex items-center gap-3">
                <Ticket size={22} className="text-blue-400" />
                <div>
                  <p className="font-semibold text-white">Event Organizer</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {user?.name || "Your account"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-end sm:p-8">
            <Link
              href="/dashboard"
              className="rounded-xl border border-white/10 px-7 py-4 text-center text-sm font-semibold text-slate-300 transition-all hover:bg-white/[0.05] hover:text-white"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-all hover:-translate-y-0.5 hover:shadow-blue-900/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  Publish Event
                  <Sparkles size={17} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function CreateEventPage() {
  return (
    <ProtectedRoute allowedRoles={["organizer"]}>
      <CreateEventForm />
    </ProtectedRoute>
  );
}
