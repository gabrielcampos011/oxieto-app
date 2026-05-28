export default function CtaBannerSection() {
  return (
    <section className="bg-brand-50 py-24">
      <div className="max-w-3xl mx-auto px-6 flex flex-col items-center text-center gap-6">
        <span className="text-brand-600 font-semibold text-xs uppercase tracking-[0.2em]">
          Dê o próximo passo
        </span>
        <h2 className="font-bold tracking-tight text-brand-950 leading-tight text-3xl md:text-4xl">
          Pronto para garantir a{" "}
          <span className="italic text-brand-600">qualidade</span> da sua
          produção?
        </h2>
        <p className="text-gray-500 text-sm max-w-md leading-relaxed">
          Fale com nosso time comercial agora e receba uma proposta
          personalizada. Atendimento rápido, transparente e focado em sua
          necessidade.
        </p>
        <a
          href="#contato"
          className="inline-flex items-center bg-brand-900 hover:bg-brand-700 hover:scale-[1.03] active:scale-95 text-white font-semibold px-10 py-3.5 rounded-full text-sm shadow-md hover:shadow-lg hover:shadow-brand-900/20 transition-all duration-200 mt-1"
        >
          Solicite um Orçamento Gratuito
        </a>
      </div>
    </section>
  );
}
