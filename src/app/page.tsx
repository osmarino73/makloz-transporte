import { HeroSection } from "@/components/layout/HeroSection"
import { FeaturesSection } from "@/components/layout/FeaturesSection"
import { WizardRoot } from "@/components/wizard/WizardRoot"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection />

      <FeaturesSection />

      <section id="wizard-section" className="w-full py-20 px-6 md:px-12 lg:px-24 relative">
        <div className="absolute inset-0 bg-slate-950 z-0" />
        <div className="absolute inset-0 bg-tech-grid opacity-20" />

        <div className="relative z-10 max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Descubre el potencial de tu operación
          </h2>
          <p className="text-muted-foreground text-lg">
            Completa este breve diagnóstico y recibe un plan de transformación digital a medida.
          </p>
        </div>

        <div className="relative z-10">
          <WizardRoot />
        </div>
      </section>

      <footer className="w-full py-10 text-center text-sm text-muted-foreground bg-slate-950 border-t border-slate-900">
        <p>© 2024 Makloz Tech. Soluciones para el transporte intermunicipal.</p>
      </footer>
    </main>
  )
}
