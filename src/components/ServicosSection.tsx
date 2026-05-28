import Image from "next/image";

const BASE =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/";

const services = [
  {
    category: "Gestão da Qualidade",
    description:
      "Laboratório próprio, indicadores de controle, validações e padronização dos processos. Conformidade com normas técnicas garantida.",
    image: `${BASE}Carrossel-Home-2-Oxieto.webp`,
  },
  {
    category: "Esterilização Industrial",
    description:
      "Óxido de etileno, método consagrado para produtos termossensíveis. Monitoramento com análise cromatográfica e indicadores químicos e biológicos.",
    image: `${BASE}Carrossel-Home-3-Oxieto.webp`,
  },
  {
    category: "Logística e Frota",
    description:
      "Localização estratégica em Minas Gerais. Estrutura otimizada para carga e descarga, frota dedicada e acomodações para motoristas.",
    image: `${BASE}Carrossel-Home-4-Oxieto.webp`,
  },
];

export default function ServicosSection() {
  return (
    <section id="servicos" className="bg-brand-900 pt-24 pb-0">

      {/* Header — com container */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col items-center text-center gap-3">
          <span className="text-brand-400 font-semibold text-xs uppercase tracking-[0.2em]">
            O que fazemos
          </span>
          <h2 className="font-bold tracking-tight text-white leading-tight text-3xl md:text-4xl">
            Nossos{" "}
            <span className="italic text-brand-400">Serviços</span>
          </h2>
          <p className="text-white/50 text-sm max-w-lg leading-relaxed">
            Três pilares fundamentais da esterilização industrial, oferecendo
            soluções completas e integradas.
          </p>
        </div>
      </div>

      {/* Grid — full width, sem padding lateral */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-800">
        {services.map((s) => (
          <div
            key={s.category}
            className="group relative overflow-hidden h-80 md:h-[480px] bg-brand-900"
          >
            <Image
              src={s.image}
              alt={s.category}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/30 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-7">
              <span className="text-brand-400 text-[0.6rem] font-semibold uppercase tracking-[0.18em] mb-1.5 group-hover:-translate-y-1 transition-transform duration-300">
                {s.category}
              </span>
              <p className="text-white/70 text-xs leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                {s.description}
              </p>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-brand-500/20 transition-all duration-300" />
          </div>
        ))}
      </div>

    </section>
  );
}
