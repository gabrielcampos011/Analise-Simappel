import Image from "next/image";
import { FileText, AlertTriangle, CheckCircle2, Code2 } from "lucide-react";

type CodeLine = {
  label?: string;
  code: string;
};

type Props = {
  number: string;
  title: string;
  description: string;
  impact: string;
  solution: string;
  image?: { src: string; alt: string; width: number; height: number };
  codeBlock?: CodeLine[];
};

export function ProblemBlock({
  number,
  title,
  description,
  impact,
  solution,
  image,
  codeBlock,
}: Props) {
  return (
    <div className="group border border-[#1e1e2a] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#300f0f] hover:shadow-[0_0_40px_rgba(220,38,38,0.08)] cursor-default backdrop-blur-sm">
      {/* Problem header */}
      <div className="border-b border-[#1e1e2a] bg-[#0f0f14]/80 px-8 py-6 flex items-start gap-6 transition-colors duration-300 group-hover:bg-[#110909]/90">
        <span className="font-sans font-bold text-4xl text-[#200d0d] leading-none select-none shrink-0 transition-colors duration-300 group-hover:text-[#DC2626]">
          {number}
        </span>
        <div className="flex flex-col gap-2">
          <span className="font-sans text-[10px] text-[#DC2626] uppercase tracking-widest">
            Ponto de Melhoria
          </span>
          <h3 className="font-display font-bold text-white text-xl leading-snug">
            {title}
          </h3>
        </div>
      </div>

      {/* Problem body */}
      <div className="bg-[#0a0a0f]/80 px-8 py-8 flex flex-col gap-8 transition-colors duration-300 group-hover:bg-[#0c0808]/90">
        {/* Description */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <FileText className="w-3 h-3 text-[#6b7080]" />
            <p className="font-sans text-[10px] text-[#6b7080] uppercase tracking-widest">
              Descrição
            </p>
          </div>
          <p className="text-sm text-[#a0a0b0] leading-relaxed">{description}</p>
        </div>

        {/* Impact */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <AlertTriangle className="w-3 h-3 text-[#6b7080]" />
            <p className="font-sans text-[10px] text-[#6b7080] uppercase tracking-widest">
              Impacto
            </p>
          </div>
          <p className="text-sm text-[#a0a0b0] leading-relaxed">{impact}</p>
        </div>

        {/* Screenshot if provided */}
        {image && (
          <div className="rounded-xl overflow-hidden border border-[#1e1e2a]">
            <div className="bg-[#161620] px-4 py-2 flex items-center gap-2 border-b border-[#1e1e2a]">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
              </div>
              <span className="font-mono text-[10px] text-[#6b7080] ml-2">
                simappel.com
              </span>
            </div>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Divider */}
        <div className="h-px bg-[#1e1e2a]" />

        {/* Solution */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <CheckCircle2 className="w-3 h-3 text-[#DC2626]" />
            <p className="font-sans text-[10px] text-[#DC2626] uppercase tracking-widest">
              Solução Recomendada
            </p>
          </div>
          <p className="text-sm text-[#a0a0b0] leading-relaxed">{solution}</p>
        </div>

        {/* Code block if provided */}
        {codeBlock && (
          <div className="bg-[#0f0f14] border border-[#1e1e2a] rounded-xl overflow-hidden">
            <div className="px-4 py-2 border-b border-[#1e1e2a] flex items-center gap-1.5">
              <Code2 className="w-3 h-3 text-[#6b7080]" />
              <span className="font-mono text-[10px] text-[#6b7080]">
                Implementação
              </span>
            </div>
            <div className="p-5 flex flex-col gap-1">
              {codeBlock.map((line, i) => (
                <div key={i}>
                  {line.label && (
                    <p className="font-mono text-[10px] text-[#6b7080] mb-1">
                      {line.label}
                    </p>
                  )}
                  <code className="font-mono text-sm text-[#ef4444] break-all">
                    {line.code}
                  </code>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
