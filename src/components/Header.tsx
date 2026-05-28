"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const LOGO_WHITE =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/Logo-Oxieto-Branca.webp";

const navLinks = [
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-950/96 backdrop-blur-md shadow-md shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="#" aria-label="Oxieto – Início">
          <Image
            src={LOGO_WHITE}
            alt="Oxieto"
            width={120}
            height={34}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`
                relative text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200
                after:content-[''] after:absolute after:bottom-[-3px] after:left-0
                after:h-[1.5px] after:w-0 after:bg-brand-400 after:rounded-full
                hover:after:w-full after:transition-[width] after:duration-300
              `}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contato"
          className="hidden md:inline-flex items-center bg-brand-500 hover:bg-brand-400 hover:scale-[1.03] active:scale-95 text-white font-semibold px-6 py-2 rounded-full text-sm transition-all duration-200"
        >
          Solicite um Orçamento
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/80 hover:text-white transition-colors p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-brand-950/98 backdrop-blur-md px-6 pb-6 flex flex-col gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white/70 hover:text-white font-medium py-3 border-b border-brand-900 text-sm transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="#contato"
            className="mt-4 text-center bg-brand-500 text-white font-semibold px-6 py-3 rounded-full text-sm"
            onClick={() => setMenuOpen(false)}
          >
            Solicite um Orçamento
          </a>
        </div>
      )}
    </header>
  );
}
