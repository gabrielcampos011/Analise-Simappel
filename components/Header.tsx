export function Header() {
  return (
    <header className="relative bg-transparent overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top agency bar */}
      <div className="relative border-b border-[#1e1e2a]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="https://goegrow.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display font-bold text-sm text-white hover:text-[#DC2626] transition-colors duration-200 tracking-tight"
          >
            Go&amp;Grow
          </a>
          <span className="text-xs text-[#6b7080]">
            Preparado por{" "}
            <span className="text-[#a0a0b0]">Gabriel Campos</span>
          </span>
        </div>
      </div>

      {/* Title block */}
      <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1e1e2a] text-[10px] font-mono text-[#6b7080] uppercase mb-10"
          style={{ letterSpacing: "0.25em" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] inline-block" />
          Relatório de Análise
        </div>

        {/* Main title */}
        <h1
          className="font-display text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.1] text-white mb-5"
          style={{ animation: "fade-up 0.8s ease-out both" }}
        >
          Análise de Desempenho
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #DC2626 0%, #ef4444 100%)",
            }}
          >
            &amp; Experiência
          </span>{" "}
          <span className="text-[#a0a0b0]">—</span>{" "}
          <span>Simappel</span>
        </h1>

        {/* Subtitle */}
        <p
          className="font-mono text-sm text-[#6b7080]"
          style={{ animation: "fade-up 0.8s ease-out 0.15s both" }}
        >
          simappel.com &nbsp;·&nbsp; Maio 2026
        </p>

        {/* Divider */}
        <div
          className="mt-16 h-px w-24 mx-auto"
          style={{
            background:
              "linear-gradient(90deg, transparent, #1e1e2a, transparent)",
          }}
        />
      </div>
    </header>
  );
}
