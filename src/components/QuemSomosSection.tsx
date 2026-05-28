import Image from "next/image";

const ABOUT_IMG =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/Quem-Somos-Pagina-Inicial-Oxieto.webp";

const stats = [
  { value: "+10", label: "Anos de Experiência" },
  { value: "336m³", label: "Capacidade Diária" },
  { value: "ISO 9001", label: "Certificado Internacionalmente" },
];

export default function QuemSomosSection() {
  return (
    <section
      id="quem-somos"
      className="grid grid-cols-1 md:grid-cols-5 min-h-[580px] lg:min-h-[660px] bg-brand-950"
    >
      {/* Esquerda — imagem 60% (3/5), full height, sem bordas */}
      <div className="relative min-h-[280px] md:min-h-0 md:col-span-3">
        <Image
          src={ABOUT_IMG}
          alt="Equipe Oxieto – Esterilização Industrial"
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover object-center"
          priority
        />
        {/* Overlay sutil nas bordas para fundir com o fundo */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-brand-950/40" />
      </div>

      {/* Direita — 40% (2/5), bg-brand-950, conteúdo editorial */}
      <div className="md:col-span-2 flex flex-col justify-center px-8 lg:px-12 py-14 gap-6">

        <span className="text-brand-400 font-semibold text-xs uppercase tracking-[0.2em]">
          Quem Somos
        </span>

        <h2 className="font-bold tracking-tight leading-tight text-white text-3xl lg:text-4xl">
          Especialistas em{" "}
          <span className="italic text-brand-400">esterilização</span>{" "}
          industrial
        </h2>

        <p className="text-white/50 text-sm leading-relaxed">
          A Oxieto atua exclusivamente no setor industrial com foco em
          segurança, rastreabilidade e agilidade em cada ciclo de
          esterilização por óxido de etileno.
        </p>

        {/* Stats inline */}
        <div className="flex flex-col mt-1">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={`flex items-center gap-5 py-3.5 ${
                i < stats.length - 1 ? "border-b border-brand-800" : ""
              }`}
            >
              <span className="text-brand-400 font-bold text-lg w-24 flex-shrink-0 tabular-nums">
                {s.value}
              </span>
              <span className="text-white/40 text-[0.65rem] font-semibold uppercase tracking-[0.15em]">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2">
          <a
            href="#contato"
            className="inline-flex items-center bg-brand-500 hover:bg-brand-400 hover:scale-[1.03] active:scale-95 text-white font-semibold px-8 py-3 rounded-full text-sm transition-all duration-200"
          >
            Fale com nosso time
          </a>
        </div>

      </div>

    </section>
  );
}
