import { Coins } from "lucide-react";

import { Sidebar } from "@/components/dashboard/sidebar";
import { PromptComposer } from "@/components/dashboard/prompt-composer";
import { ToolCard } from "@/components/dashboard/tool-card";
import { RecentProjectCard } from "@/components/dashboard/recent-project-card";
import { TutorialBanner } from "@/components/dashboard/tutorial-banner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { recentProjects, toolCards } from "@/data/mock";

// Stub handlers — this is a standalone prototype with no backend.
const log = (msg: string) => () => console.log(`[jpeg.ai] ${msg}`);

function TopHeader() {
  return (
    <header className="flex h-9 shrink-0 items-center justify-between">
      <div />
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-xl bg-[#f1f5f9] px-3 py-2">
          <Coins className="size-3.5 text-[#0f172a]" />
          <span className="text-xs font-semibold text-[#0f172a]">146 credits</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="font-geist text-[13px] font-semibold text-[#475569]"
                aria-label="What are credits?"
              >
                ?
              </button>
            </TooltipTrigger>
            <TooltipContent>
              Credits are spent each time you generate. Top up any time.
            </TooltipContent>
          </Tooltip>
        </div>
        <button
          type="button"
          onClick={log("buy more credits")}
          className="flex h-7 items-center rounded-xl bg-[#f0f3ad] px-4 py-2 font-geist text-xs font-semibold text-[#0f172a] transition-transform hover:scale-[1.02]"
        >
          Buy more
        </button>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex h-screen w-screen overflow-hidden bg-[#fafbfd]">
        <Sidebar onNavigate={(l) => log(`nav: ${l}`)()} />

        <main className="flex h-full min-w-0 flex-1 flex-col justify-between overflow-hidden px-10 pb-10 pt-6">
          <TopHeader />

          {/* Scrollable middle zone */}
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto py-3">
            {/* Hero + composer */}
            <section className="flex flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-[64px] font-semibold leading-tight text-[#0f172a]">
                  Welcome to Jpeg.ai
                </h1>
                <p className="text-base font-normal text-[#0f172a] opacity-60">
                  You're a prompt away from anything you can imagine.
                </p>
              </div>
              <PromptComposer
                onGenerate={log("generate")}
                onAttach={log("attach")}
              />
            </section>

            {/* Tools */}
            <section className="flex flex-col gap-4">
              <h2 className="font-geist text-base font-bold text-[#0f172a]">
                Or pick a tool
              </h2>
              <div className="grid grid-cols-4 gap-4">
                {toolCards.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    onClick={log(`tool: ${tool.title}`)}
                  />
                ))}
              </div>
            </section>

            {/* Recents */}
            <section className="flex flex-col gap-4">
              <h2 className="text-base font-bold text-[#0f172a]">My recents</h2>
              <div className="grid grid-cols-4 gap-4">
                {recentProjects.map((project) => (
                  <RecentProjectCard
                    key={project.id}
                    project={project}
                    onOpen={log(`open: ${project.title}`)}
                    onResume={log(`resume: ${project.title}`)}
                  />
                ))}
              </div>
            </section>
          </div>

          <TutorialBanner onWatch={log("watch tutorial")} />
        </main>
      </div>
    </TooltipProvider>
  );
}
