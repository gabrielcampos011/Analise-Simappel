import { Monitor, Smartphone } from "lucide-react";
import { ScoreRing } from "./ScoreRing";

type ScoreCard = {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  scores: { value: number; label: string }[];
};

const DESKTOP: ScoreCard = {
  label: "Desktop",
  Icon: Monitor,
  scores: [
    { value: 99, label: "Desempenho" },
    { value: 94, label: "Acessibilidade" },
    { value: 96, label: "Práticas recomen." },
    { value: 92, label: "SEO" },
  ],
};

const MOBILE: ScoreCard = {
  label: "Mobile",
  Icon: Smartphone,
  scores: [
    { value: 95, label: "Desempenho" },
    { value: 94, label: "Acessibilidade" },
    { value: 96, label: "Práticas recomen." },
    { value: 92, label: "SEO" },
  ],
};

function Card({ card, baseDelay }: { card: ScoreCard; baseDelay: number }) {
  return (
    <div className="group flex-1 bg-[#0f0f14]/80 border border-[#1e1e2a] rounded-2xl p-8 transition-all duration-300 hover:border-[#300f0f] hover:shadow-[0_0_40px_rgba(220,38,38,0.08)] hover:-translate-y-0.5 cursor-default backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-8">
        <card.Icon className="w-3.5 h-3.5 text-[#6b7080] transition-colors duration-300 group-hover:text-[#a0a0b0]" />
        <p className="font-sans text-[11px] text-[#6b7080] uppercase tracking-widest transition-colors duration-300 group-hover:text-[#a0a0b0]">
          {card.label}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-4 md:gap-6">
        {card.scores.map((s, i) => (
          <ScoreRing
            key={s.label}
            score={s.value}
            label={s.label}
            delay={baseDelay + i * 0.1}
          />
        ))}
      </div>
    </div>
  );
}

export function ScoresSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <p className="font-sans text-[10px] text-[#DC2626] uppercase tracking-widest mb-10">
        PageSpeed Insights — Diagnóstico
      </p>

      <div className="flex flex-col md:flex-row gap-4">
        <Card card={DESKTOP} baseDelay={0.2} />
        <Card card={MOBILE} baseDelay={0.6} />
      </div>

      <p className="mt-8 text-sm text-[#6b7080] leading-relaxed max-w-2xl">
        O site apresenta desempenho excepcional em ambos os ambientes —
        resultados que colocam o{" "}
        <span className="text-[#a0a0b0]">simappel.com</span> entre os{" "}
        <span className="text-white">5% mais rápidos da web</span>.
      </p>
    </section>
  );
}
