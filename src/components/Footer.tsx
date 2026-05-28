import Image from "next/image";
import Link from "next/link";

const LOGO_WHITE =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/Logo-Oxieto-Branca.webp";

const links = [
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-950 border-t border-brand-900">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <Image
              src={LOGO_WHITE}
              alt="Oxieto"
              width={110}
              height={32}
              className="h-7 w-auto object-contain"
            />
            <p className="text-white/30 text-xs leading-relaxed max-w-xs text-center md:text-left">
              Pioneiros no eixo RJ–MG–ES em esterilização industrial com óxido
              de etileno.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center md:justify-end gap-x-7 gap-y-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/40 hover:text-white/80 text-xs font-medium uppercase tracking-widest transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-5 border-t border-brand-900 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-white/25 text-xs">
            Copyright 2025 – Oxieto – Todos os Direitos Reservados
          </p>
          <p className="text-white/20 text-xs">
            Rodovia BR 267 – KM 45, Maripá de Minas – MG
          </p>
        </div>
      </div>
    </footer>
  );
}
