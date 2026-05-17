import { createFileRoute, Link } from "@tanstack/react-router";
import { Starfield } from "@/components/Starfield";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de Privacidad · Cloe Clover" },
      { name: "description", content: "Política de privacidad del bot de Discord Cloe Clover." },
    ],
  }),
  component: Privacidad,
});

function Privacidad() {
  return (
    <div className="relative min-h-screen">
      <Starfield />
      <Navbar />
      <main className="relative z-10 container mx-auto px-4 pt-32 pb-20 max-w-3xl">
        <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition">
          ← Volver al inicio
        </Link>
        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold gradient-text">Política de Privacidad</h1>
        <p className="mt-2 text-sm text-muted-foreground">Última actualización: {new Date().toLocaleDateString("es-ES")}</p>

        <div className="mt-10 space-y-8 glass rounded-3xl p-8 text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold mb-2">1. Datos que recopilamos</h2>
            <p className="text-muted-foreground">
              Cloe Clover almacena únicamente los datos necesarios para su funcionamiento: ID del servidor,
              ID de usuarios, configuraciones del servidor y datos de economía/niveles.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-2">2. Uso de los datos</h2>
            <p className="text-muted-foreground">
              Los datos se utilizan exclusivamente para proporcionar las funcionalidades del bot. No vendemos ni
              compartimos información con terceros.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-2">3. Eliminación de datos</h2>
            <p className="text-muted-foreground">
              Puedes solicitar la eliminación de tus datos contactando con el desarrollador. Al eliminar el bot
              del servidor, los datos asociados se eliminan automáticamente tras 30 días.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-2">4. Contacto</h2>
            <p className="text-muted-foreground">
              Para cualquier consulta sobre privacidad, contacta a Sky (Skye.ff) a través de Discord.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
