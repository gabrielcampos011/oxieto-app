import Image from "next/image";

const LOGO_ANVISA =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/Logo-Anvisa.webp";
const LOGO_ISO =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/Logo-Iso-9001.webp";

export default function HeroSection() {
  return (
    <section className="bg-brand-950 pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-6">

        {/* Eyebrow */}
        <p className="inline-flex items-center gap-3 text-brand-400 font-semibold text-xs uppercase tracking-[0.2em]">
          <span className="w-6 h-px bg-brand-400/60" />
          Pioneiros no eixo RJ – MG – ES
          <span className="w-6 h-px bg-brand-400/60" />
        </p>

        {/* Display heading — inline contrast */}
        <h1 className="font-bold tracking-tight leading-[1.05] text-white">
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            Esterilização
          </span>
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl italic text-brand-400">
            Industrial
          </span>
          <span className="block text-base sm:text-lg md:text-xl font-medium text-white/60 mt-3 normal-case tracking-wide">
            com Óxido de Etileno
          </span>
        </h1>

        <p className="text-white/50 text-sm max-w-md leading-relaxed">
          Segurança e Qualidade Garantidas. Esterilização exclusiva para o
          setor industrial com rastreabilidade total em cada ciclo.
        </p>

        <a
          href="#contato"
          className="inline-flex items-center bg-brand-500 hover:bg-brand-400 hover:scale-[1.03] active:scale-95 text-white font-semibold text-sm px-10 py-3.5 rounded-full shadow-md shadow-brand-900/50 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-200 mt-1"
        >
          Solicite um Orçamento
        </a>

        {/* Certifications strip */}
        <div className="flex items-center gap-7 mt-4 opacity-50 hover:opacity-80 transition-opacity duration-300">
          <Image
            src={LOGO_ANVISA}
            alt="Registrado na ANVISA"
            width={80}
            height={36}
            className="h-7 w-auto object-contain brightness-0 invert"
          />
          <span className="w-px h-5 bg-white/20" />
          <Image
            src={LOGO_ISO}
            alt="Certificação ISO 9001"
            width={80}
            height={36}
            className="h-7 w-auto object-contain brightness-0 invert"
          />
        </div>

      </div>
    </section>
  );
}
