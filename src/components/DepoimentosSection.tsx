"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const DEPOIMENTO_IMG =
  "https://homologacaogoegrow.com.br/oxieto/wp-content/uploads/2025/04/Depoimento-Oxieto.webp";

interface Testimonial {
  text: string;
  author: string;
  role: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    text: "A Oxieto nos surpreendeu pela agilidade e pela qualidade do processo. O controle de rastreabilidade deu total segurança para nossa operação. Recomendamos fortemente.",
    author: "Paulo Henrique",
    role: "Empresa Parceira",
    image: DEPOIMENTO_IMG,
  },
  {
    text: "A qualidade e a agilidade da Oxieto superaram nossas expectativas. Os laudos detalhados e o processo certificado foram fundamentais para a aprovação do nosso produto junto à ANVISA.",
    author: "Carlos Eduardo",
    role: "Gestor de Produção",
    image: DEPOIMENTO_IMG,
  },
];

export default function DepoimentosSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, total]);

  return (
    <section className="bg-brand-900 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-12">
          <span className="text-brand-400 font-semibold text-xs uppercase tracking-[0.2em]">
            Voz dos Clientes
          </span>
          <h2 className="font-bold tracking-tight text-white leading-tight text-3xl md:text-4xl">
            <span className="italic text-brand-400">Depoimentos</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="max-w-2xl mx-auto">

          {/* Track */}
          <div
            className="overflow-hidden rounded-2xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.author} className="min-w-full">
                  <div className="bg-brand-800 p-8 md:p-10 flex flex-col md:flex-row gap-7 items-start border border-brand-700/60 shadow-xl shadow-brand-950/40">

                    {/* Photo */}
                    <div className="flex-shrink-0">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden ring-2 ring-brand-700">
                        <Image
                          src={t.image}
                          alt={t.author}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-4">
                      <Quote size={20} className="text-brand-500/40" />
                      <p className="text-white/70 text-sm md:text-base leading-relaxed italic">
                        &ldquo;{t.text}&rdquo;
                      </p>
                      <div>
                        <p className="text-white font-semibold text-sm">{t.author}</p>
                        <p className="text-white/40 text-xs uppercase tracking-widest mt-0.5">
                          {t.role}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-8 h-8 rounded-full border border-brand-700 text-white/40 hover:text-white hover:border-brand-500 flex items-center justify-center transition-all duration-200"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft size={15} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 bg-brand-400"
                      : "w-1.5 bg-brand-700 hover:bg-brand-600"
                  }`}
                  aria-label={`Ir para depoimento ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-8 h-8 rounded-full border border-brand-700 text-white/40 hover:text-white hover:border-brand-500 flex items-center justify-center transition-all duration-200"
              aria-label="Próximo depoimento"
            >
              <ChevronRight size={15} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
