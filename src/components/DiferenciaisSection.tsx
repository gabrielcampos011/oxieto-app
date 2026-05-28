import { Boxes, ShieldCheck, ScanLine, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Diferencial {
  titulo: string;
  descricao: string;
  Icon: LucideIcon;
}

const diferenciais: Diferencial[] = [
  {
    titulo: "Capacidade de até 336m³/dia",
    descricao:
      "Alta produtividade com qualidade garantida. Atendemos a grandes demandas com agilidade e precisão técnica.",
    Icon: Boxes,
  },
  {
    titulo: "ISO 9001 e Atendimento 24/7",
    descricao:
      "Certificação de qualidade internacional. Operação ininterrupta para atender às necessidades da sua empresa.",
    Icon: ShieldCheck,
  },
  {
    titulo: "Processo 100% Rastreável",
    descricao:
      "Controle digital de cada ciclo, garantindo rastreabilidade completa dos materiais processados.",
    Icon: ScanLine,
  },
  {
    titulo: "Equipe Técnica Qualificada",
    descricao:
      "Profissionais com ampla experiência em esterilização industrial e fabricação de produtos para saúde.",
    Icon: Users,
  },
];

export default function DiferenciaisSection() {
  return (
    <section id="diferenciais" className="bg-brand-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-12">
          <span className="text-brand-600 font-semibold text-xs uppercase tracking-[0.2em]">
            Por que escolher a Oxieto
          </span>
          <h2 className="font-bold tracking-tight text-brand-950 leading-tight text-3xl md:text-4xl">
            Nossos{" "}
            <span className="italic text-brand-600">Diferenciais</span>
          </h2>
        </div>

        {/* Cards — 4 colunas × 1 linha */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {diferenciais.map(({ titulo, descricao, Icon }) => (
            <div
              key={titulo}
              className="group bg-white rounded-2xl p-6 flex flex-col gap-4 border border-brand-100 hover:border-brand-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-100/60 transition-all duration-300 cursor-default"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center border border-brand-100 group-hover:bg-brand-500 group-hover:text-white group-hover:border-brand-500 group-hover:scale-110 transition-all duration-300">
                <Icon size={18} strokeWidth={1.5} />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-brand-950 text-sm leading-snug">
                  {titulo}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {descricao}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
