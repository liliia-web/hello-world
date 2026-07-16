import { Info } from "lucide-react";

import { cn } from "@/lib/utils";
import type { RecentProject } from "@/data/mock";

interface RecentProjectCardProps {
  project: RecentProject;
  onOpen?: () => void;
  onResume?: () => void;
}

export function RecentProjectCard({
  project,
  onOpen,
  onResume,
}: RecentProjectCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "flex flex-1 flex-col overflow-hidden rounded-2xl border bg-white p-4 text-left",
        project.unfinished
          ? "border-dashed border-[#e7b39e]"
          : "border-[#e5eaf1]"
      )}
      style={{ boxShadow: "0px 4px 12px rgba(0,0,0,0.02)" }}
    >
      <div className="flex flex-col gap-2">
        <p className="truncate text-[10px] font-normal text-[#0f172a] opacity-50">
          {project.date}
        </p>
        <p className="truncate text-base font-semibold text-[#0f172a]">
          {project.title}
        </p>
      </div>

      {project.unfinished && (
        <div className="mt-6 flex items-center justify-between gap-2">
          <span className="flex shrink-0 items-center gap-1 rounded-md bg-[#fcf5f3] px-2 py-1">
            <span className="font-geist text-[10px] font-semibold text-[#c2410c]">
              UNFINISHED
            </span>
            <Info className="size-3 text-[#c2410c]" />
          </span>
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onResume?.();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                onResume?.();
              }
            }}
            className="flex h-7 items-center rounded-lg bg-[#f0f3ad] px-4 font-geist text-xs font-semibold text-[#0f172a]"
          >
            Resume now
          </span>
        </div>
      )}
    </button>
  );
}
