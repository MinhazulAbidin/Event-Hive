
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Ticket,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { loginUser } from "@/services/auth.service";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await loginUser(formData);

      login(response);

      toast.success("Welcome back to EventHive!");

      router.push("/events");
      router.refresh();
    } catch (error: unknown) {
      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
      ) {
        const apiError = error as {
          response?: {
            data?: {
              message?: string;
            };
          };
        };

        toast.error(
          apiError.response?.data?.message || "Login failed"
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b18] px-4 py-12 text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/40 backdrop-blur-2xl lg:grid-cols-2">

          {/* Left section */}
          <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-800 to-purple-900 p-12 lg:flex">
            <div className="absolute -right-20 top-20 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-10 top-32 h-60 w-60 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

            <Link href="/" className="relative z-10 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-xl">
                <Ticket size={25} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Event<span className="text-blue-200">Hive</span>
              </span>
            </Link>

            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-100 backdrop-blur-xl">
                <Sparkles size={15} />
                Your next experience starts here
              </div>

              <h1 className="max-w-md text-5xl font-extrabold leading-tight tracking-tight">
                Discover events.
                <br />
                Create memories.
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-blue-100/80">
                Connect with amazing people, explore exciting experiences,
                and never miss an event worth attending.
              </p>

              <div className="mt-12 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {["A", "M", "S", "R"].map((item, index) => (
                    <div
                      key={item}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-indigo-800 text-sm font-bold ${
                        index % 2 === 0
                          ? "bg-blue-300 text-blue-950"
                          : "bg-purple-300 text-purple-950"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-blue-100/80">
                  Be part of something amazing
                </p>
              </div>
            </div>

            <p className="relative z-10 text-xs text-blue-100/60">
              © 2026 EventHive. All rights reserved.
            </p>
          </div>

          {/* Right section */}
          <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
            <div className="w-full max-w-md">
              <Link
                href="/"
                className="mb-12 inline-flex items-center gap-2 text-xl font-bold lg:hidden"
              >
                <Ticket className="text-blue-400" />
                Event<span className="text-blue-400">Hive</span>
              </Link>

              <div className="mb-10">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Welcome Back
                </p>

                <h2 className="text-4xl font-extrabold tracking-tight">
                  Sign in to your account
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Enter your credentials to continue your EventHive journey.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Email Address
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 transition-all focus-within:border-blue-500/60 focus-within:bg-white/[0.07] focus-within:ring-4 focus-within:ring-blue-500/10">
                    <Mail size={19} className="text-slate-500" />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-sm font-medium text-slate-300"
                    >
                      Password
                    </label>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 transition-all focus-within:border-blue-500/60 focus-within:bg-white/[0.07] focus-within:ring-4 focus-within:ring-blue-500/10">
                    <LockKeyhole size={19} className="text-slate-500" />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-500 transition-colors hover:text-white"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white shadow-lg shadow-blue-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-900/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
                  {!isSubmitting && (
                    <ArrowRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>
              </form>

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-slate-500">
                  NEW TO EVENTHIVE?
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <p className="text-center text-sm text-slate-400">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
