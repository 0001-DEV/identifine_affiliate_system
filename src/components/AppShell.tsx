"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { XtremLogo } from "./XtremLogo";
import { ThemeToggle } from "./ThemeToggle";
import { LogOut } from "lucide-react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("");
  const [userRole, setUserRole] = useState<string>("");

  const syncUser = () => {
    if (typeof window === "undefined") return;
    setCurrentUserId(localStorage.getItem("xtrem_user_id"));
    setUserName(localStorage.getItem("xtrem_user_name") || "");
    setUserRole(localStorage.getItem("xtrem_user_role") || "");
    setMounted(true);
  };

  useEffect(() => {
    syncUser();
    window.addEventListener("xtrem-auth-change", syncUser);
    return () => window.removeEventListener("xtrem-auth-change", syncUser);
  }, [pathname]);

  const isPublicRoute =
    pathname === "/" ||
    pathname === "/pricing" ||
    pathname === "/faq" ||
    pathname === "/portal" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/guide" ||
    pathname?.startsWith("/r/") ||
    pathname?.startsWith("/invoice/");

  useEffect(() => {
    if (!mounted) return;
    if (!currentUserId && !isPublicRoute) {
      router.replace("/login");
      return;
    }
    if (
      currentUserId &&
      userRole !== "ADMIN" &&
      pathname?.startsWith("/admin")
    ) {
      router.replace("/dashboard");
    }
  }, [mounted, currentUserId, userRole, isPublicRoute, pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("xtrem_user_id");
    localStorage.removeItem("xtrem_user_name");
    localStorage.removeItem("xtrem_user_role");
    localStorage.removeItem("xtrem_user_code");
    window.dispatchEvent(new Event("xtrem-auth-change"));
    router.replace("/login");
  };

  // If on a public route, render directly without the authenticated app bar
  if (
    !currentUserId ||
    pathname === "/" ||
    pathname === "/pricing" ||
    pathname === "/faq" ||
    pathname === "/portal" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/guide" ||
    pathname?.startsWith("/invoice/") ||
    pathname?.startsWith("/r/")
  ) {
    const hasOwnNav =
      pathname === "/" ||
      pathname === "/pricing" ||
      pathname === "/faq" ||
      pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/portal";

    return (
      <div className="min-h-[100dvh] bg-[#070708] text-white relative">
        {!hasOwnNav && (
          <div className="absolute top-4 right-4 z-50 no-print">
            <ThemeToggle />
          </div>
        )}
        {children}
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: "#E5E7EB" }}
      className="min-h-[100dvh] w-full max-w-full overflow-x-clip bg-[#E5E7EB] text-neutral-900"
    >
      {/* Clean Light-Gray App Bar with Dark-Gray Divider Line */}
      <header className="sticky top-0 z-40 border-b border-neutral-500/40 bg-[#ECEEF2]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3.5">
          <Link href={userRole === "ADMIN" ? "/admin" : "/dashboard"} className="shrink-0">
            <XtremLogo variant="dark" size="sm" showSubtitle={false} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="hidden sm:inline max-w-[160px] truncate text-xs font-bold text-neutral-700">
              {userName}
            </span>
            <button
              onClick={handleLogout}
              className="lg:hidden btn-3d-obsidian shrink-0 inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-xs font-extrabold cursor-pointer"
            >
              <span className="icon-3d-orb-dark flex h-6 w-6 items-center justify-center rounded-full">
                <LogOut className="w-3.5 h-3.5" />
              </span>
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-2.5 sm:px-6 pt-3 pb-24 sm:pt-6 lg:pb-8">
        {children}
      </main>
    </div>
  );
}
