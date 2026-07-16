import { Info, PanelLeftClose } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  footerItems,
  libraryItems,
  navItems,
  recentRows,
  type NavItem,
} from "@/data/mock";

interface SidebarProps {
  onNavigate?: (label: string) => void;
}

function NavRow({
  item,
  size = 18,
  textSize = "text-base",
  onNavigate,
}: {
  item: NavItem;
  size?: number;
  textSize?: string;
  onNavigate?: (label: string) => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onNavigate?.(item.label)}
      className={cn(
        "flex w-full items-center gap-3 px-3 py-2 text-left transition-colors",
        item.active
          ? "rounded-xl bg-[#e5eefb]"
          : "rounded-lg hover:bg-slate-100"
      )}
    >
      <Icon
        style={{ width: size, height: size }}
        className={cn("shrink-0", item.active ? "text-[#0f172a]" : "text-[#64748b]")}
        strokeWidth={2}
      />
      <span
        className={cn(
          textSize,
          "min-w-0 flex-1 truncate",
          item.active
            ? "font-semibold text-[#0f172a]"
            : "font-medium text-[#64748b]"
        )}
      >
        {item.label}
      </span>
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-3 text-[10px] font-bold uppercase tracking-wide text-[rgba(100,116,139,0.5)]">
      {children}
    </p>
  );
}

export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col justify-between overflow-y-auto border-r border-[#e2e8f0] bg-[#f8fafc] px-4 py-6">
      {/* Upper */}
      <div className="flex flex-col gap-7">
        {/* Brand */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-3">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-sm font-bold text-white">
              J
            </div>
            <span className="font-geist text-lg font-bold text-[#262633]">
              .Jpeg Studio
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate?.("collapse")}
            className="text-[#94a3b8] transition-colors hover:text-[#475569]"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="size-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavRow key={item.label} item={item} onNavigate={onNavigate} />
          ))}
        </nav>

        {/* My recents */}
        <div className="flex flex-col gap-2">
          <SectionLabel>My Recents</SectionLabel>
          <div className="flex flex-col gap-0.5">
            {recentRows.map((row, i) => (
              <button
                key={`${row.label}-${i}`}
                type="button"
                onClick={() => onNavigate?.(row.label)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left transition-colors hover:bg-slate-100"
              >
                <span className="min-w-0 flex-1 truncate text-base font-normal text-[#475569]">
                  {row.label}
                </span>
                {row.unfinished && (
                  <span className="flex shrink-0 items-center gap-1 rounded-md bg-[rgba(194,65,12,0.1)] px-2 py-1">
                    <span className="font-geist text-[10px] font-semibold text-[#c2410c]">
                      UNFINISHED
                    </span>
                    <Info className="size-3 text-[#c2410c]" />
                  </span>
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate?.("More")}
              className="px-3 py-1.5 text-left text-xs text-[rgba(71,85,105,0.5)] underline"
            >
              More
            </button>
          </div>
        </div>

        {/* Library */}
        <div className="flex flex-col gap-2">
          <SectionLabel>Library</SectionLabel>
          <div className="flex flex-col gap-1">
            {libraryItems.map((item) => (
              <NavRow key={item.label} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </div>

      {/* Lower */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          {footerItems.map((item) => (
            <NavRow
              key={item.label}
              item={item}
              textSize="text-sm"
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <div className="h-px w-full bg-[#e2e8f0]" />

        {/* User row */}
        <div className="flex items-center gap-3">
          <div className="size-9 shrink-0 rounded-full bg-gradient-to-br from-[#f472b6] via-[#a855f7] to-[#3b82f6]" />
          <div className="flex min-w-0 flex-1 items-center justify-between">
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="truncate text-sm font-semibold text-[#262633]">
                My account
              </p>
              <p className="text-xs font-medium text-[#64748b]">Free Plan</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.("theme-toggle")}
              className="relative h-6 w-11 shrink-0 rounded-full bg-[#e2e8f0] transition-colors"
              aria-label="Toggle theme"
            >
              <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
