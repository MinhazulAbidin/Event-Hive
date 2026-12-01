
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
  User,
  Users,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { signupUser } from "@/services/auth.service";
import { UserRole } from "@/types/auth";

export default function SignupPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "attendee" as UserRole,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setIsSubmitting(true);

      const { confirmPassword, ...signupData } = formData;

      const response = await signupUser(signupData);

      toast.success(
        response.message || "Account created successfully!"
      );

      router.push("/login");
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
          apiError.response?.data?.message || "Signup failed"
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b18] px-4 py-10 text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/40 backdrop-blur-2xl lg:grid-cols-2">

          {/* Left section */}
          <div className="relative hidden min-h-[760px] flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-blue-800 to-purple-900 p-12 lg:flex">
            <div className="absolute -right-20 top-20 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-10 top-32 h-60 w-60 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />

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
                Join the community
              </div>

              <h1 className="max-w-md text-5xl font-extrabold leading-tight tracking-tight">
                Your journey
                <br />
                starts here.
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-blue-100/80">
                Create your account and unlock a world of experiences.
                Discover events, connect with people, and make memories
                that last.
              </p>

              <div className="mt-12 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
                  <Users size={23} className="text-blue-200" />
                  <p className="mt-4 text-2xl font-bold">Community</p>
                  <p className="mt-1 text-xs text-blue-100/70">
                    Connect with people
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
                  <Ticket size={23} className="text-purple-200" />
                  <p className="mt-4 text-2xl font-bold">Experiences</p>
                  <p className="mt-1 text-xs text-blue-100/70">
                    Explore exciting events
                  </p>
                </div>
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
                className="mb-10 inline-flex items-center gap-2 text-xl font-bold lg:hidden"
              >
                <Ticket className="text-blue-400" />
                Event<span className="text-blue-400">Hive</span>
              </Link>

              <div className="mb-8">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Get Started
                </p>

                <h2 className="text-4xl font-extrabold tracking-tight">
                  Create your account
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Join EventHive and start discovering amazing experiences.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Full Name
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 transition-all focus-within:border-blue-500/60 focus-within:bg-white/[0.07] focus-within:ring-4 focus-within:ring-blue-500/10">
                    <User size={19} className="text-slate-500" />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* Email */}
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
                      className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />
                  </div>
                </div>

                {/* Role selection */}
                <div>
                  <label className="mb-3 block text-sm font-medium text-slate-300">
                    Choose Account Type
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    {(["attendee", "organizer"] as UserRole[]).map(
                      (role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, role })
                          }
                          className={`rounded-xl border p-4 text-left transition-all ${
                            formData.role === role
                              ? "border-blue-500/60 bg-blue-500/10 ring-2 ring-blue-500/10"
                              : "border-white/10 bg-white/[0.03] hover:border-white/20"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold capitalize">
                              {role}
                            </span>

                            <span
                              className={`h-4 w-4 rounded-full border-2 ${
                                formData.role === role
                                  ? "border-blue-400 bg-blue-400"
                                  : "border-slate-600"
                              }`}
                            />
                          </div>

                          <p className="mt-2 text-xs leading-5 text-slate-400">
                            {role === "attendee"
                              ? "Discover and book events"
                              : "Create and manage events"}
                          </p>
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Password
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 transition-all focus-within:border-blue-500/60 focus-within:bg-white/[0.07] focus-within:ring-4 focus-within:ring-blue-500/10">
                    <LockKeyhole size={19} className="text-slate-500" />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                      className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-500 transition-colors hover:text-white"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Confirm Password
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 transition-all focus-within:border-blue-500/60 focus-within:bg-white/[0.07] focus-within:ring-4 focus-within:ring-blue-500/10">
                    <LockKeyhole size={19} className="text-slate-500" />

                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="text-slate-500 transition-colors hover:text-white"
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirmPassword ? (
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
                  {isSubmitting ? "Creating Account..." : "Create Account"}

                  {!isSubmitting && (
                    <ArrowRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>
              </form>

              <p className="mt-8 text-center text-sm text-slate-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
