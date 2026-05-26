import { Zap, Search, Layers, type LucideIcon } from "lucide-react";

type Strength = {
  number: string;
  Icon: LucideIcon;
  title: string;
  description: string;
};

const STRENGTHS: Strength[] = [
  {
    number: "01",
    Icon: Zap,
    title: "Velocidade excepcional",
    description:
      "Scores acima de 95 em todos os indicadores de desempenho, desktop e mobile. First Contentful Paint abaixo de 0,5s no desktop.",
  },
  {
    number: "02",
    Icon: Search,
    title: "SEO e Acessibilidade",
    description:
      "Boas práticas de otimização para buscadores e acessibilidade implementadas corretamente ao longo de todo o site.",
  },
  {
    number: "03",
    Icon: Layers,
    title: "Estabilidade de layout",
    description:
      "CLS (Cumulative Layout Shift) igual a zero — nenhum deslocamento visual durante o carregamento da página.",
  },
];

export function StrengthsSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      <div className="h-px bg-[#1e1e2a] mb-16" />

      <p className="font-sans text-[10px] text-[#DC2626] uppercase tracking-widest mb-10">
        Pontos Fortes
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {STRENGTHS.map((s) => (
          <div
            key={s.number}
            className="group bg-[#0f0f14]/80 border border-[#1e1e2a] rounded-xl p-6 flex flex-col gap-4 transition-all duration-300 hover:border-[#220d0d] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(220,38,38,0.07)] cursor-default backdrop-blur-sm"
          >
            {/* Icon badge + number */}
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#DC2626]/15"
                style={{
                  background: "rgba(220,38,38,0.08)",
                  border: "1px solid rgba(220,38,38,0.15)",
                }}
              >
                <s.Icon className="w-4 h-4 text-[#DC2626] transition-colors duration-300 group-hover:text-[#ef4444]" />
              </div>
              <span className="font-sans text-[11px] text-[#DC2626] transition-colors duration-300 group-hover:text-[#ef4444]">
                {s.number}
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-white text-base mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-[#6b7080] leading-relaxed">
                {s.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
