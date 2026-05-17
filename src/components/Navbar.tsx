import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import avatar from "@/assets/cloe-avatar.png";

const INVITE_URL =
  "https://discord.com/oauth2/authorize?client_id=1504631390367645857&permissions=8&integration_type=0&scope=bot";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#estadisticas", label: "Stats" },
    { href: "#caracteristicas", label: "Características" },
    { href: "#comandos", label: "Comandos" },
    { href: "#invitar", label: "Invitar" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all ${
            scrolled ? "glass-strong glow" : "glass"
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={avatar}
              alt="Cloe Clover"
              className="w-9 h-9 rounded-full ring-2 ring-primary/40 glow object-cover"
            />
            <span className="text-lg font-bold gradient-text">Cloe Clover</span>
          </Link>

          <ul className="hidden md:flex items-center gap-7 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={INVITE_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex btn-primary !py-2 !px-5 text-sm"
          >
            Invitar
          </a>

          <button
            className="md:hidden text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-4 animate-fade-up">
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-muted-foreground hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={INVITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary w-full justify-center mt-2"
                >
                  Invitar Bot
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
