// Hooks de react
import { useEffect, useState } from "react";

// Animaciones
import { motion } from "motion/react";

// Iconos
import { Moon, Sun, Menu } from "lucide-react";

// Funciones auxiliares

import { cn } from "@/lib/utils";

// Informacion del portafolio
import { profile } from "@/data/profile";

// TEMA, IDIOMA Y TRADUCCIONES
import { useSite } from "@/context/SiteContext";

// Componentes reutilizables de shadcn/ui
import { Button } from "@/components/ui/button";

// Sheet es un panel lateral de shadcn/ui que gestiona automáticamente
// la apertura, cierre, accesibilidad y animaciones del menú móvil.
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {

  // Estilo global del sitio
  const { theme, toggleTheme, lang, setLang, t } = useSite();

  // Cambia el estilo de la navar al hacer scroll
  const [scrolled, setScrolled] = useState(false);

  // Controla la apertura del menu movil
  const [open, setOpen] = useState(false);

  // Detecta el scroll de la pagina
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    // Comprueba la posicion inicial
    handleScroll();

    // Escucha el evento scroll
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    // Limpia el listener al desmontar el componente
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Enlaces de navegacion
  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#projects", label: t.nav.projects },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <motion.header
    // Animacion de entrada de la navbar
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav
        aria-label="Main"

        // cn() combina clases de Tailwind de forma condicional y evita conflictos.
        className={cn(

          // Estilo normal
          "mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-all duration-500",
          
          // Estilo al hacer scroll
          scrolled &&
            "mt-3 rounded-2xl glass-panel px-6 py-3 md:mx-auto md:max-w-5xl"
        )}
      >
        {/* Logo */}

        <a
          href="#home"
          className="font-display text-lg font-bold tracking-[0.18em] text-foreground transition-colors hover:text-accent"
        >
          {profile.initials}
          <span className="text-accent">.</span>
        </a>

        {/* Menú de escritorio*/}

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm text-muted-foreground transition-colors
                hover:text-foreground
                after:absolute
                after:-bottom-1.5
                after:left-0
                after:h-px
                after:w-full
                after:origin-right
                after:scale-x-0
                after:bg-accent
                after:transition-transform
                after:duration-300
                hover:after:origin-left
                hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Controles de la derecha */}

        <div className="flex items-center gap-2">

          {/* Selector de idioma*/}
          <div
            className="flex items-center rounded-full border border-border p-0.5"
            role="group"
          >
            {["en", "es"].map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium uppercase transition-colors",
                  lang === code
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Cambia modo claro y oscuro*/}
          <Button
  variant="ghost"
  size="icon"
  onClick={() => {
    console.log("click");
    toggleTheme();
  }}
  className="rounded-full border border-border"
>
            {theme === "dark" ? (
                <Sun className="size-4" />
            ) : (
                <Moon className="size-4" />
            )}
        </Button>

        {/*Menú móvil*/}

        <Sheet open={open} onOpenChange={setOpen}>

          {/*Boton que abre el panel*/}
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-border md:hidden"
            >
              <Menu className="size-4" />
            </Button>
          </SheetTrigger>

          {/*Panel lateral */}
          <SheetContent side="right" className="w-72">

            {/* Enlaces del menú móvil */}
            <div className="mx-6 mt-2 space-y-1 rounded-2xl glass-panel p-4 md:hidden">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </SheetContent>
</Sheet>
        </div>
      </nav>
    </motion.header>
  );
}