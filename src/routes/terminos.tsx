import { createFileRoute, Link } from "@tanstack/react-router";
import { Starfield } from "@/components/Starfield";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos de Servicio · Cloe Clover" },
      { name: "description", content: "Términos de servicio del bot de Discord Cloe Clover." },
    ],
  }),
  component: Terminos,
});

function Terminos() {
  return (
    <div className="relative min-h-screen">
      <Starfield />
      <Navbar />
      <main className="relative z-10 container mx-auto px-4 pt-32 pb-20 max-w-3xl">
        <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition">
          ← Volver al inicio
        </Link>
        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold gradient-text">Términos de Servicio</h1>
        <p className="mt-2 text-sm text-muted-foreground">Última actualización: {new Date().toLocaleDateString("es-ES")}</p>

        <div className="mt-10 space-y-8 glass rounded-3xl p-8 text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold mb-2">1. Aceptación</h2>
            <p className="text-muted-foreground">
              Al invitar y utilizar Cloe Clover en tu servidor de Discord, aceptas estos términos en su totalidad.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-2">2. Uso permitido</h2>
            <p className="text-muted-foreground">
              El bot debe usarse de acuerdo a los Términos de Servicio de Discord. Está prohibido usar el bot
              para spam, raids o cualquier actividad ilegal.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-2">3. Disponibilidad</h2>
            <p className="text-muted-foreground">
              El servicio se ofrece "tal cual" y puede experimentar interrupciones. No garantizamos disponibilidad
              ininterrumpida.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-2">4. Cambios</h2>
            <p className="text-muted-foreground">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios se publicarán
              en esta página.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
