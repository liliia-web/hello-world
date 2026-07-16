import { cn } from "@/lib/utils";
import type { ToolCard as ToolCardData } from "@/data/mock";

const checkerboard =
  "repeating-conic-gradient(#e2e8f0 0% 25%, #ffffff 0% 50%) 50% / 12px 12px";

function Thumb({
  background,
  checkerboard: isCheckerboard,
  className,
  style,
}: {
  background?: string;
  checkerboard?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cn("rounded-lg", className)}
      style={{
        background: isCheckerboard ? checkerboard : background,
        ...style,
      }}
    />
  );
}

interface ToolCardProps {
  tool: ToolCardData;
  onClick?: () => void;
}

export function ToolCard({ tool, onClick }: ToolCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-1 flex-col gap-3 rounded-2xl border border-[#e2e8f0] bg-white p-5 text-left transition-shadow hover:shadow-md"
      style={{ boxShadow: "0px 4px 6px rgba(0,0,0,0.02)" }}
    >
      {/* Before / after thumbnails */}
      <div className="flex items-center gap-3">
        <Thumb
          background={tool.before}
          className="size-11 shrink-0 -rotate-12"
        />
        <svg
          width="30"
          height="16"
          viewBox="0 0 30 16"
          fill="none"
          className="shrink-0 text-[#94a3b8]"
        >
          <path
            d="M1 11 C 8 2, 20 2, 27 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M23 6 L28 8 L24 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <Thumb
          background={tool.after}
          checkerboard={tool.afterCheckerboard}
          className="size-[72px] shrink-0"
          style={{ boxShadow: "4px 4px 20px rgba(0,0,0,0.25)" }}
        />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1">
        <p className="font-geist text-base font-semibold text-[#0f172a]">
          {tool.title}
        </p>
        <p className="font-geist text-xs font-normal leading-[1.4] text-[#475569]">
          {tool.description}
        </p>
      </div>
    </button>
  );
}
