import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import avatar from "@/assets/cloe-avatar.png";
import { Starfield } from "@/components/Starfield";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cloe Clover · Bot multifuncional para Discord" },
      {
        name: "description",
        content:
          "Cloe Clover es el bot todo-en-uno para tu servidor de Discord: moderación, economía, anime, música, anti-raid y más de 100 comandos en español.",
      },
      { property: "og:title", content: "Cloe Clover · Bot de Discord" },
      {
        property: "og:description",
        content: "Más de 100 comandos en español para tu comunidad de Discord.",
      },
    ],
  }),
  component: Index,
});

const INVITE_URL =
  "https://discord.com/oauth2/authorize?client_id=1504631390367645857&permissions=8&integration_type=0&scope=bot";

const features = [
  { icon: "🛡️", title: "Moderación", desc: "Ban, kick, mute, warns, logs avanzados y mucho más." },
  { icon: "💰", title: "Economía", desc: "Sistema completo con tienda, trabajos, banco y ranking." },
  { icon: "🌸", title: "Anime", desc: "Búsqueda de anime, manga, waifus y reacciones kawaii." },
  { icon: "🎵", title: "Música", desc: "Reproduce desde YouTube, Spotify y SoundCloud en HD." },
  { icon: "🎉", title: "Diversión", desc: "Memes, trivia, juegos, 8ball y minijuegos interactivos." },
  { icon: "⚔️", title: "Anti-Raid", desc: "Protección automática contra raids, spam y bots." },
  { icon: "🎂", title: "Cumpleaños", desc: "Felicita automáticamente a tus miembros." },
  { icon: "💍", title: "Matrimonios", desc: "Cásate con otros miembros y crea tu familia." },
  { icon: "🎁", title: "Eventos", desc: "Sorteos, giveaways y eventos programados." },
  { icon: "🔞", title: "NSFW", desc: "Contenido para adultos en canales marcados." },
  { icon: "🔧", title: "Utilidad", desc: "Encuestas, recordatorios, traductor y herramientas." },
  { icon: "⚙️", title: "Configuración", desc: "Panel completo y personalizable a tu medida." },
];

const commands: Record<string, { name: string; desc: string }[]> = {
  Moderación: [
    { name: "/ban", desc: "Banea a un usuario del servidor." },
    { name: "/kick", desc: "Expulsa a un usuario del servidor." },
    { name: "/mute", desc: "Silencia a un usuario por un tiempo." },
    { name: "/warn", desc: "Advierte a un usuario por su comportamiento." },
    { name: "/clear", desc: "Borra mensajes en masa." },
  ],
  Economía: [
    { name: "/balance", desc: "Muestra tu balance actual." },
    { name: "/trabajar", desc: "Trabaja para ganar monedas." },
    { name: "/tienda", desc: "Abre la tienda del servidor." },
    { name: "/ranking", desc: "Top de usuarios más ricos." },
  ],
  Anime: [
    { name: "/anime", desc: "Busca información sobre un anime." },
    { name: "/waifu", desc: "Muestra una waifu aleatoria." },
    { name: "/hug", desc: "Abraza a otro miembro." },
    { name: "/kiss", desc: "Besa a otro miembro." },
  ],
  Música: [
    { name: "/play", desc: "Reproduce una canción." },
    { name: "/queue", desc: "Muestra la cola de reproducción." },
    { name: "/skip", desc: "Salta a la siguiente canción." },
    { name: "/lyrics", desc: "Muestra la letra de la canción." },
  ],
  Diversión: [
    { name: "/meme", desc: "Envía un meme aleatorio." },
    { name: "/8ball", desc: "Pregunta a la bola mágica." },
    { name: "/trivia", desc: "Juega trivia con tus amigos." },
  ],
  Utilidad: [
    { name: "/recordar", desc: "Crea un recordatorio." },
    { name: "/encuesta", desc: "Crea una encuesta rápida." },
    { name: "/traducir", desc: "Traduce texto a otro idioma." },
  ],
};

function Index() {
  const tabs = Object.keys(commands);
  const [active, setActive] = useState(tabs[0]);

  const { data: stats } = useQuery({
    queryKey: ["bot-stats"],
    queryFn: async () => {
      const res = await fetch("/api/public/stats");
      if (!res.ok) throw new Error("stats");
      return res.json() as Promise<{ servers: number; users: number; commands: number }>;
    },
    refetchInterval: 15_000,
    refetchOnWindowFocus: true,
    staleTime: 10_000,
  });

  return (
    <div className="relative min-h-screen">
      <Starfield />
      <Navbar />

      <main className="relative z-10 pt-28">
        {/* HERO */}
        <section id="inicio" className="container mx-auto px-4 pb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-medium text-primary mb-5">
                ✨ Más de 100 comandos disponibles
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
                <span className="gradient-text animate-gradient bg-[length:200%_200%] bg-gradient-to-r from-[#e879f9] to-[#a855f7]">
                  Cloe Clover
                </span>
              </h1>
              <p className="mt-4 text-xl text-foreground/90 font-medium">
                Tu bot multifuncional para Discord 🍀
              </p>
              <p className="mt-3 text-muted-foreground max-w-lg">
                Moderación, economía, música, anime y mucho más en un solo bot.
                Diseñado especialmente para comunidades hispanohablantes.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={INVITE_URL} target="_blank" rel="noreferrer" className="btn-primary animate-pulse-glow">
                  🚀 Invitar Bot
                </a>
                <button
                  disabled
                  title="Servidor de soporte próximamente"
                  className="btn-ghost opacity-60 cursor-not-allowed"
                >
                  💬 Servidor de Soporte
                </button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Servidor de soporte: próximamente</p>
            </div>

            <div className="relative flex justify-center animate-fade-up">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e879f9]/30 to-[#a855f7]/30 blur-3xl rounded-full" />
              <div className="relative animate-float">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#e879f9] to-[#a855f7] blur-2xl opacity-60 animate-pulse-glow" />
                <img
                  src={avatar}
                  width={420}
                  height={420}
                  alt="Cloe Clover bot avatar"
                  className="relative w-72 md:w-96 rounded-full glass-strong p-2 glow-strong"
                />
                <span className="absolute -top-2 -right-2 text-3xl animate-twinkle">✨</span>
                <span className="absolute top-1/3 -left-4 text-2xl animate-twinkle" style={{ animationDelay: "1s" }}>
                  ⭐
                </span>
                <span className="absolute bottom-4 right-0 text-2xl animate-twinkle" style={{ animationDelay: "2s" }}>
                  💫
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section id="estadisticas" className="container mx-auto px-4 py-16">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { value: stats?.servers ?? 2500, suffix: "+", label: "Servidores" },
                { value: stats?.users ?? 180000, suffix: "+", label: "Usuarios" },
                { value: stats?.commands ?? 100, suffix: "+", label: "Comandos" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="glass gradient-border rounded-3xl p-8 text-center hover:scale-[1.03] transition-transform"
                >
                  <div className="text-5xl md:text-6xl font-extrabold gradient-text">
                    <Counter key={s.value} to={s.value} suffix={s.suffix} />
                  </div>
                  <p className="mt-2 text-muted-foreground font-medium">{s.label}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-primary/70">● En vivo</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* FEATURES */}
        <section id="caracteristicas" className="container mx-auto px-4 py-20">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-4xl md:text-5xl font-bold">
                Todo lo que tu servidor <span className="gradient-text">necesita</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Más de 12 categorías de comandos para mantener tu comunidad activa, divertida y segura.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="glass gradient-border rounded-2xl p-6 h-full hover:-translate-y-1 hover:glow transition-all group cursor-default">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#e879f9]/30 to-[#a855f7]/30 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* COMMANDS */}
        <section id="comandos" className="container mx-auto px-4 py-20">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-4xl md:text-5xl font-bold">
                Comandos <span className="gradient-text">populares</span>
              </h2>
              <p className="mt-4 text-muted-foreground">Explora algunos de los comandos más usados por categoría.</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setActive(t)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    active === t
                      ? "bg-gradient-to-r from-[#e879f9] to-[#a855f7] text-white glow"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {commands[active].map((c, i) => (
              <Reveal key={c.name} delay={i * 50}>
                <div className="glass rounded-2xl p-5 flex items-start gap-4 hover:glow transition-all">
                  <code className="shrink-0 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#e879f9]/20 to-[#a855f7]/20 text-primary font-mono text-sm border border-primary/30">
                    {c.name}
                  </code>
                  <p className="text-sm text-muted-foreground pt-1">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* INVITE CTA */}
        <section id="invitar" className="container mx-auto px-4 py-20">
          <Reveal>
            <div className="relative overflow-hidden glass-strong gradient-border rounded-[2.5rem] p-10 md:p-16 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e879f9]/20 via-transparent to-[#a855f7]/20" />
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#e879f9]/30 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#a855f7]/30 rounded-full blur-3xl" />
              <div className="relative">
                <span className="text-5xl animate-float inline-block">🍀</span>
                <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
                  ¿Listo para invitar a <span className="gradient-text">Cloe Clover</span>?
                </h2>
                <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
                  Añade el bot a tu servidor en segundos y desbloquea más de 100 comandos para tu comunidad.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <a
                    href={INVITE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary text-lg !px-10 !py-4 animate-pulse-glow"
                  >
                    🚀 Invitar Bot Ahora
                  </a>
                  <button disabled className="btn-ghost opacity-60 cursor-not-allowed">
                    💬 Soporte (próximamente)
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
