import { CirclePlus, Paperclip } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { composerSelectors } from "@/data/mock";

interface PromptComposerProps {
  onGenerate?: () => void;
  onAttach?: () => void;
}

export function PromptComposer({ onGenerate, onAttach }: PromptComposerProps) {
  return (
    <div
      className="mx-auto flex w-[820px] max-w-full flex-col gap-4 rounded-3xl border border-[#e2e8f0] bg-white p-4"
      style={{ boxShadow: "0px 60px 40px rgba(59,130,246,0.1)" }}
    >
      {/* Input row */}
      <div className="flex items-center gap-3">
        <CirclePlus className="size-6 shrink-0 text-[#94a3b8]" strokeWidth={1.5} />
        <span className="flex-1 font-geist text-base font-normal text-[#94a3b8]">
          Just describe what you would like to generate...
        </span>
      </div>

      <div className="h-px w-full bg-[#e2e8f0]" />

      {/* Settings row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {composerSelectors.map((selector) => (
            <Select key={selector.id} defaultValue={selector.value}>
              <SelectTrigger className="h-auto gap-2 rounded-lg border-[#f1f5f9] bg-[#fafcff] px-3 py-2 shadow-none focus:ring-0 [&>svg]:size-3.5 [&>svg]:text-[#94a3b8] [&>svg]:opacity-100">
                <span className="flex flex-col items-start gap-0.5 text-left">
                  <span className="font-geist text-[10px] font-normal text-[#94a3b8]">
                    {selector.label}
                  </span>
                  <span className="font-geist text-sm font-semibold text-[#0f172a]">
                    <SelectValue />
                  </span>
                </span>
              </SelectTrigger>
              <SelectContent>
                {selector.options.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onAttach}
            className="flex size-[42px] shrink-0 items-center justify-center rounded-xl text-[#64748b] transition-colors hover:bg-slate-100"
            aria-label="Attach file"
          >
            <Paperclip className="size-5" />
          </button>
          <button
            type="button"
            onClick={onGenerate}
            className="flex h-[42px] items-center rounded-xl border border-white bg-[#3b82f6] px-6 py-2 text-base font-semibold text-white transition-transform hover:scale-[1.02]"
            style={{ boxShadow: "0px 10px 12px rgba(59,130,246,0.2)" }}
          >
            Generate · 3 credits
          </button>
        </div>
      </div>
    </div>
  );
}
