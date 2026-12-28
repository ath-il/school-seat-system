"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { GraduationCap, LogOut, Menu, X } from "lucide-react";
import { NAV_ITEMS, type NavItem } from "@/components/layout/nav-items";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function isActiveRoute(pathname: string, item: NavItem): boolean {
  if (item.href === "/") return pathname === "/";
  if (item.href === "/exams") {
    return (
      pathname.startsWith("/exams") &&
      !pathname.includes("/registrations") &&
      !pathname.includes("/allocation") &&
      !pathname.includes("/seating-chart")
    );
  }
  if (item.href === "/registrations") {
    return (
      pathname.startsWith("/registrations") ||
      pathname.includes("/registrations")
    );
  }
  if (item.href === "/allocations") {
    return (
      pathname.startsWith("/allocations") ||
      pathname.includes("/allocation") ||
      pathname.includes("/seating-chart")
    );
  }
  return item.matchPrefixes.some((p) => pathname.startsWith(p));
}

export function AppShell({
  user,
  children,
}: {
  user: {
    username: string;
    name: string;
    isSuperuser: boolean;
    isStaff: boolean;
  };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const mainItems = NAV_ITEMS.filter((i) => i.group === "main");
  const examItems = NAV_ITEMS.filter((i) => i.group === "exam");

  const roleLabel = user.isSuperuser
    ? "Superuser"
    : user.isStaff
      ? "Administrator"
      : "User";

  function renderNavGroup(title: string, items: NavItem[]) {
    return (
      <div>
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </p>
        <nav className="space-y-1" aria-label={title}>
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActiveRoute(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile overlay */}
      {mobileOpen ? (
        <div
          className="no-print fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      {/* Sidebar */}
      <aside
        className={cn(
          "no-print fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#13204a] text-white transition-transform duration-200 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span>SeatWise</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {renderNavGroup("Main Menu", mainItems)}
          <div className="border-t border-white/10" />
          {renderNavGroup("Examination", examItems)}
        </div>

        <div className="border-t border-white/10 p-3">
          <div className="mb-2 flex items-center gap-2.5 rounded-lg bg-white/5 px-3 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/30 text-xs font-bold uppercase text-blue-200">
              {(user.name || user.username).slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user.name || user.username}
              </p>
              <p className="truncate text-xs text-slate-400">{roleLabel}</p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="w-full justify-start text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="print-main flex min-h-screen flex-col lg:pl-64">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-border p-2 text-foreground hover:bg-secondary lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-semibold text-foreground leading-tight">
                School Administration
              </p>
              <p className="text-xs text-muted-foreground leading-tight">
                Examination Seat Management System
              </p>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-foreground">
              {user.name || user.username}
            </p>
            <p className="text-xs text-muted-foreground">{roleLabel}</p>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
