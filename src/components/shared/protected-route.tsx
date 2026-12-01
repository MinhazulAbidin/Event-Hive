
"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, ShieldCheck } from "lucide-react";

import { useAuth } from "@/context/auth-context";
import { UserRole } from "@/types/auth";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();

  const { user, isAuthenticated, isLoading } = useAuth();

  const hasAccess =
    !allowedRoles ||
    (user !== null && allowedRoles.includes(user.role));

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (!hasAccess) {
      router.replace("/events");
    }
  }, [isLoading, isAuthenticated, hasAccess, router]);

  if (isLoading || !isAuthenticated || !hasAccess) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080b18] text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
          {isLoading ? (
            <LoaderCircle
              size={30}
              className="animate-spin text-blue-400"
            />
          ) : (
            <ShieldCheck size={30} className="text-blue-400" />
          )}
        </div>

        <h2 className="mt-6 text-lg font-semibold">
          {isLoading ? "Checking your session..." : "Checking access..."}
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Please wait while we verify your account.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
