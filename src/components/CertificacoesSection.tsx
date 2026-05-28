import Image from "next/image";

const BASE =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/";

const certs = [
  { src: `${BASE}Logo-Anvisa.webp`, alt: "Registrado na ANVISA", w: 120 },
  { src: `${BASE}Logo-Iso-9001.webp`, alt: "ISO 9001 Certificado", w: 110 },
];

export default function CertificacoesSection() {
  return (
    <section className="bg-brand-50 py-20 border-y border-brand-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-brand-600/60 font-semibold text-xs uppercase tracking-[0.2em] mb-10">
          Homologado e Certificado por
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {certs.map((c) => (
            <div
              key={c.alt}
              className="bg-brand-900 border border-brand-800 rounded-2xl px-8 py-5 hover:border-brand-600 hover:shadow-md hover:shadow-brand-900/40 transition-all duration-300"
            >
              <Image
                src={c.src}
                alt={c.alt}
                width={c.w}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
