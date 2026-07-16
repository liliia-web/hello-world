import { ArrowRight, Info } from "lucide-react";

interface TutorialBannerProps {
  onWatch?: () => void;
}

export function TutorialBanner({ onWatch }: TutorialBannerProps) {
  return (
    <footer className="flex shrink-0 items-center justify-between rounded-2xl bg-[#f0f3ad] px-6 py-4">
      <div className="flex items-center gap-3">
        <Info className="size-[18px] shrink-0 text-[#0f172a]" />
        <p className="text-base font-normal text-[#0f172a]">
          New here? A 95 second tour of the Studio
        </p>
      </div>
      <button
        type="button"
        onClick={onWatch}
        className="flex items-center gap-1.5 text-base font-semibold text-[#0f172a]"
      >
        Watch tutorial
        <ArrowRight className="size-3.5" />
      </button>
    </footer>
  );
}
