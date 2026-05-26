import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 py-16">
      {/* Top divider */}
      <div className="h-px bg-[#1e1e2a] mb-12" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <a
            href="https://goegrow.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1 font-display font-bold text-white hover:text-[#DC2626] transition-colors text-sm"
          >
            Go&amp;Grow
            <ExternalLink className="w-3 h-3 opacity-50 group-hover/link:opacity-100 transition-opacity" />
          </a>
          <span className="font-mono text-[10px] text-[#6b7080]">
            goegrow.com.br
          </span>
        </div>

        <p className="font-mono text-[10px] text-[#6b7080] text-center">
          Análise elaborada por{" "}
          <span className="text-[#a0a0b0]">Gabriel Campos</span>
          {" "}·{" "}
          <span className="text-[#a0a0b0]">Maio 2026</span>
        </p>
      </div>
    </footer>
  );
}
