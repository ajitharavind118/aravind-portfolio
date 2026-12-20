import React from 'react';
import {
  Atom,
  Braces,
  CircuitBoard,
  Code2,
  FileCode2,
  GitBranch,
  Github,
  Layout,
  Palette,
  PenTool,
  Radio,
  Server,
  Sparkles,
  Terminal,
  Wifi,
} from 'lucide-react';
import { TECH_STACK } from '../data/portfolio';

const TECH_ICON_MAP = {
  code: Code2,
  braces: Braces,
  atom: Atom,
  fileCode: FileCode2,
  palette: Palette,
  server: Server,
  terminal: Terminal,
  gitBranch: GitBranch,
  github: Github,
  wifi: Wifi,
  circuitBoard: CircuitBoard,
  radio: Radio,
  sparkles: Sparkles,
  layout: Layout,
  penTool: PenTool,
} as const;

export const TechMarquee: React.FC = () => {
  const repeatedItems = [...TECH_STACK, ...TECH_STACK];

  return (
    <section
      aria-label="Technologies and Tools"
      className="overflow-hidden border-b border-[#DCE8F5]/70 bg-white py-9"
    >
      <div className="mx-auto mb-5 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#2563EB] uppercase">
          Core Technologies &amp; Craft
        </p>
      </div>

      <div className="marquee-wrapper relative mx-auto max-w-[100vw] overflow-hidden">
        {/* Soft white fade edges */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-28"
          aria-hidden="true"
        />

        <div className="animate-marquee flex items-center gap-4 px-4">
          {repeatedItems.map((tech, idx) => {
            const Icon = TECH_ICON_MAP[tech.iconKey];
            const isDuplicate = idx >= TECH_STACK.length;
            return (
              <div
                key={`${tech.name}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-[#F1F7FC]/65 px-4 py-2.5 transition-colors duration-200 hover:border-[#2563EB]/35 hover:bg-white hover:shadow-[0_4px_14px_rgba(37,99,235,0.08)]"
              >
                <Icon className="h-4 w-4 text-[#2563EB] transition-transform duration-200 group-hover:scale-110" />
                <span className="text-sm font-medium whitespace-nowrap text-[#102A43]">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
