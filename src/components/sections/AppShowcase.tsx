"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export default function AppShowcase() {
  return (
    <section className="py-0">
      <ContainerScroll
        titleComponent={
          <h2 className="font-display font-[800] text-3xl md:text-5xl mb-6">
            <span className="text-[#F2F2FA]">Decouvre </span>
            <span className="text-[#CDFF00]">l&apos;experience Athlit</span>
          </h2>
        }
      >
        <div className="w-full h-full bg-[#06060C] rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="font-display font-[800] text-lg text-[#CDFF00]">
              ATHLIT
            </span>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-[#CDFF00]" />
              <div className="w-2 h-2 rounded-full bg-[#1E1E32]" />
              <div className="w-2 h-2 rounded-full bg-[#1E1E32]" />
            </div>
          </div>

          {/* Recovery Ring */}
          <div className="flex flex-col items-center gap-3 py-6">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#1E1E32"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#00FFB2"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50 * 0.82} ${2 * Math.PI * 50 * 0.18}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-[800] text-3xl text-[#F2F2FA]">
                  82%
                </span>
                <span className="text-[#8E8EA0] text-xs font-mono">
                  Recovery
                </span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-full py-3.5 bg-[#CDFF00] text-[#04040A] font-body font-semibold text-sm rounded-xl">
            COMMENCER LA SEANCE
          </button>

          {/* Bottom Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0A0A14] border border-[#1E1E32] rounded-xl p-4">
              <span className="text-[#8E8EA0] text-xs font-mono block mb-1">
                Proteines
              </span>
              <span className="text-[#F2F2FA] font-display font-[800] text-2xl">
                124g
              </span>
            </div>
            <div className="bg-[#0A0A14] border border-[#1E1E32] rounded-xl p-4">
              <span className="text-[#8E8EA0] text-xs font-mono block mb-1">
                Streak
              </span>
              <span className="text-[#CDFF00] font-display font-[800] text-2xl">
                12j
              </span>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
