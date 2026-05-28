import { MapPin, Phone, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface InfoItem {
  label: string;
  value: string;
  Icon: LucideIcon;
}

const info: InfoItem[] = [
  {
    label: "Endereço",
    value: "Rodovia BR 267 – KM 45, Maripá de Minas – MG",
    Icon: MapPin,
  },
  {
    label: "Telefone",
    value: "(32) 99999.0000",
    Icon: Phone,
  },
  {
    label: "E-mail",
    value: "contato@oxieto.com.br",
    Icon: Mail,
  },
];

const inputBase =
  "bg-brand-900 border border-brand-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-white placeholder:text-white/25 text-sm rounded-full px-5 py-3 outline-none transition-all duration-200";

export default function ContatoSection() {
  return (
    <section id="contato" className="bg-brand-950 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-24 items-start">

          {/* Left – Info */}
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <span className="text-brand-400 font-semibold text-xs uppercase tracking-[0.2em]">
                Entre em Contato
              </span>
              <h2 className="font-bold tracking-tight text-white leading-tight text-3xl md:text-4xl">
                Vamos{" "}
                <span className="italic text-brand-400">Conversar?</span>
              </h2>
              <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                Fale com nosso time comercial e receba uma proposta
                personalizada. Atendimento rápido e focado em sua necessidade.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {info.map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="group flex items-start gap-4 cursor-default"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-brand-900 border border-brand-800 text-brand-400 flex items-center justify-center group-hover:bg-brand-800 group-hover:border-brand-700 transition-colors duration-200">
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-white/35 text-[0.6rem] font-semibold uppercase tracking-widest">
                      {label}
                    </p>
                    <p className="text-white/80 text-sm font-medium mt-0.5">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Form */}
          <form className="flex flex-col gap-3.5" noValidate>
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-white/40 text-[0.6rem] font-semibold uppercase tracking-widest">
                  Nome
                </label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className={inputBase}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/40 text-[0.6rem] font-semibold uppercase tracking-widest">
                  Empresa
                </label>
                <input
                  type="text"
                  placeholder="Sua empresa"
                  className={inputBase}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-white/40 text-[0.6rem] font-semibold uppercase tracking-widest">
                E-mail
              </label>
              <input
                type="email"
                placeholder="seu@email.com"
                className={inputBase}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-white/40 text-[0.6rem] font-semibold uppercase tracking-widest">
                Mensagem
              </label>
              <textarea
                rows={5}
                placeholder="Descreva sua necessidade..."
                className="bg-brand-900 border border-brand-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-white placeholder:text-white/25 text-sm rounded-2xl px-5 py-4 outline-none transition-all duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-1 w-full bg-brand-500 hover:bg-brand-400 hover:scale-[1.01] active:scale-[0.99] text-white font-semibold py-3.5 rounded-full text-sm transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-brand-500/20"
            >
              Enviar Mensagem
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
