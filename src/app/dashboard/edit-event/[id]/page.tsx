"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";
import ProtectedRoute from "@/components/shared/protected-route";
import axiosInstance from "@/lib/axios";

interface EventForm {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}

const initialForm: EventForm = {
  title: "",
  description: "",
  category: "technology",
  date: "",
  location: "",
  total_seats: 1,
  price: 0,
};

function toLocalDateTime(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function EditEventContent() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [formData, setFormData] = useState<EventForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axiosInstance.get(`/events/${id}`);
        const event = response.data.data;

        setFormData({
          title: event.title,
          description: event.description,
          category: event.category,
          date: toLocalDateTime(event.date),
          location: event.location,
          total_seats: Number(event.total_seats),
          price: Number(event.price),
        });
      } catch (error) {
        console.error(error);
        toast.error("Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchEvent();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "total_seats" || name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (new Date(formData.date) <= new Date()) {
      toast.error("Event date must be in the future");
      return;
    }

    if (formData.total_seats < 1 || formData.price < 0) {
      toast.error("Please enter valid seats and price");
      return;
    }

    setSubmitting(true);

    try {
      await axiosInstance.patch(`/events/${id}`, {
        ...formData,
        date: new Date(formData.date).toISOString(),
      });

      toast.success("Event updated successfully!");
      router.push("/dashboard/my-events");
      router.refresh();
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to update event");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-32 text-center text-gray-400">
        Loading event details...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#080b16] text-white">
      <section className="mx-auto max-w-3xl px-5 py-12 md:px-8">
        <button
          onClick={() => router.back()}
          className="mb-7 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Organizer Dashboard
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">Edit Event</h1>

          <p className="mt-2 text-gray-400">Update your event information.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-indigo-950/20 md:p-8"
        >
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Event Title
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none transition focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={5}
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none transition focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none focus:border-indigo-500"
            >
              {[
                "technology",
                "business",
                "education",
                "workshop",
                "conference",
                "music",
                "sports",
                "entertainment",
                "other",
              ].map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Date & Time
            </label>
            <input
              type="datetime-local"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Total Seats
              </label>
              <input
                type="number"
                name="total_seats"
                min="1"
                value={formData.total_seats}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Ticket Price (৳)
              </label>
              <input
                type="number"
                name="price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 font-semibold shadow-lg shadow-indigo-500/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={18} />
            {submitting ? "Updating Event..." : "Save Changes"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default function EditEventPage() {
  return (
    <ProtectedRoute allowedRoles={["organizer"]}>
      <EditEventContent />
    </ProtectedRoute>
  );
}
