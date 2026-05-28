import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MetricsStrip from "@/components/MetricsStrip";
import QuemSomosSection from "@/components/QuemSomosSection";
import ServicosSection from "@/components/ServicosSection";
import DiferenciaisSection from "@/components/DiferenciaisSection";
import CertificacoesSection from "@/components/CertificacoesSection";
import DepoimentosSection from "@/components/DepoimentosSection";
import CtaBannerSection from "@/components/CtaBannerSection";
import ContatoSection from "@/components/ContatoSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1 ─ Hero: dark green, full viewport */}
        <HeroSection />

        {/* 2 ─ Métricas: dark green strip */}
        <MetricsStrip />

        {/* 3 ─ Quem Somos: white */}
        <QuemSomosSection />

        {/* 4 ─ Serviços: dark green bento grid */}
        <ServicosSection />

        {/* 5 ─ Diferenciais: light green 2×2 */}
        <DiferenciaisSection />

        {/* 6 ─ Certificações: white, logos */}
        <CertificacoesSection />

        {/* 7 ─ Depoimentos: dark green floating card */}
        <DepoimentosSection />

        {/* 8 ─ CTA Banner: light green */}
        <CtaBannerSection />

        {/* 9 ─ Contato: darkest green, form */}
        <ContatoSection />
      </main>
      <Footer />
    </>
  );
}
