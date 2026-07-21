"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Volume2 } from "lucide-react";
import VideoPlayer from "./VideoPlayer";
import { VithaAssistant } from "./index";

type Scene = "vitha-intro.mp4" | "pm-update.mp4" | "vitha-question.mp4" | "developer-update.mp4" | "qa-update.mp4" | "vitha-analysis.mp4";
const opening: Scene[] = ["vitha-intro.mp4", "pm-update.mp4", "vitha-question.mp4"];
const details: Record<Scene, { speaker: string; subtitle: string }> = {
  "vitha-intro.mp4": { speaker: "Vitha AI", subtitle: "I’ve reviewed the sprint signals. Let’s focus on what could affect delivery." },
  "pm-update.mp4": { speaker: "Project Manager", subtitle: "The sprint is progressing, but we need clarity on the critical path." },
  "vitha-question.mp4": { speaker: "Vitha AI", subtitle: "What should I investigate first?" },
  "developer-update.mp4": { speaker: "Developer", subtitle: "API-145 is blocked by a backend dependency. It could affect QA this sprint." },
  "qa-update.mp4": { speaker: "QA Engineer", subtitle: "Testing is ready, but the delayed API would shift our validation window." },
  "vitha-analysis.mp4": { speaker: "Vitha AI", subtitle: "I’ve evaluated the dependency, capacity, and delivery impact. Insights are ready." },
};
const participants = ["Project Manager", "Developer", "QA Engineer", "Architect", "Vitha AI"];

export default function MeetingExperience({ onAnalysisComplete }: { onAnalysisComplete: () => void }) {
  const [index, setIndex] = useState(0); const [branch, setBranch] = useState<"developer-update.mp4" | "qa-update.mp4" | "pm-update.mp4" | null>(null);
  const scene = branch ? (index === 0 ? branch : "vitha-analysis.mp4") : opening[index];
  const info = details[scene]; const choosing = !branch && index === 2;
  const advance = () => { if (branch) { if (index === 0) setIndex(1); else onAnalysisComplete(); return; } if (index < 2) setIndex(v => v + 1); };
  const choose = (next: NonNullable<typeof branch>) => { setBranch(next); setIndex(0); };
  return <div className="mt-6 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
    <div className="glass relative min-h-72 overflow-hidden rounded-2xl bg-slate-950">
      <VideoPlayer video={scene} onEnded={choosing ? undefined : advance} />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-5 pt-20"><p className="rounded-xl bg-black/55 px-4 py-3 text-sm font-medium"><b className="mr-1 text-cyan">{info.speaker}:</b>{info.subtitle}</p><div className="mt-3 flex justify-between text-xs"><span className="flex items-center gap-2 text-red-300"><i className="h-2 w-2 rounded-full bg-red-400" /> LIVE AI DELIVERY SYNC</span><span>Auto-playing scene</span></div></div>
      {choosing && <div className="absolute inset-0 grid place-items-center bg-ink/75 p-5"><div className="w-full max-w-md text-center"><p className="mb-4 text-xl font-bold">What should Vitha investigate?</p><div className="grid gap-2"><button onClick={() => choose("developer-update.mp4")} className="rounded-xl bg-cobalt px-4 py-3 font-bold">API Dependency</button><button onClick={() => choose("qa-update.mp4")} className="rounded-xl border border-cyan/60 px-4 py-3 font-bold">Testing Delay</button><button onClick={() => choose("pm-update.mp4")} className="rounded-xl border border-violet/60 px-4 py-3 font-bold">Resource Issue</button></div></div></div>}
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">{participants.map(name => { const active = name === info.speaker; return <motion.div key={name} animate={active ? { boxShadow: ["0 0 0 #06b6d400", "0 0 24px #06b6d480", "0 0 0 #06b6d400"] } : {}} transition={{ duration: 2, repeat: Infinity }} className={`glass rounded-xl p-3 ${active ? "border-cyan" : ""}`}>{name === "Vitha AI" ? <VithaAssistant small /> : <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet font-bold">{name.split(" ").map(x => x[0]).join("")}</div>}<div className="mt-2 flex justify-between gap-1"><span className="truncate text-xs">{name}</span>{active && <Volume2 size={14} className="text-cyan" />}</div></motion.div>; })}</div>
    {!choosing && <div className="lg:col-span-2 text-center text-xs text-slate-400">Scenes progress automatically when each local video ends.</div>}
  </div>;
}
