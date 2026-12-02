// DATOS
import { profile } from "@/data/profile";

// CONTEXTO
import { useSite } from "@/context/useSite";

// ANIMACIONES
import { motion } from "motion/react";

// COMPONENTES UI
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";

// ICONOS
import {
  ArrowRightFromLine,
  ArrowDownFromLine,
} from "lucide-react";

// STACK
import { stack } from "@/data/stack";

const Hero = () => {

  // Traducciones según el idioma
  const { t } = useSite();

  return (

    /* Hero */
    <section
      id="home"
      className="relative overflow-hidden pt-19 pb-14 md:pt-26 md:pb-22"
    >

      {/* Resplandor decorativo del fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]"
      />

      {/* Contenedor principal */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_1fr]">

        {/* Información principal */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* Estado de disponibilidad */}
          {profile.available && (
            <Badge
              variant="outline"
              className="gap-2 rounded-full bg-surface/60 text-muted-foreground"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>

              {t.hero.available}
            </Badge>
          )}

          {/* Nombre */}
          <h1 className="mt-6 text-4xl leading-[1.1] font-bold text-gradient sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          {/* Profesión */}
          <h2 className="mt-4 font-display text-sm uppercase tracking-[0.28em] text-accent">
            {t.hero.role}
          </h2>

          {/* Presentación */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t.hero.intro}
          </p>

          {/* Botones principales */}
          <div className="mt-10 flex flex-wrap gap-3">

            {/* Botón hacia proyectos */}
            <ButtonLink
              size="lg"
              className="group rounded-xl bg-primary hover:bg-primary-hover"
              href="#projects"
            >
              {t.hero.viewProjects}

              {/* Se anima cuando el botón recibe hover */}
              <ArrowRightFromLine className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>

            {/* Botón para descargar el CV */}
            <ButtonLink
              size="lg"
              variant="outline"
              className="group rounded-xl border-border"
              href={profile.resume}
              download
            >
              {/* Se anima cuando el botón recibe hover */}
              <ArrowDownFromLine className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />

              {t.hero.downloadCv}
            </ButtonLink>

          </div>

        </motion.div>

        {/* Tarjeta del stack tecnológico */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96}}
          animate={{ opacity:1, scale: 1}}
          transition={{ duration:0.8, delay:0.15, ease:[0.22, 1, 0.36, 1]}}
          className="relative"
        >

          {/* Animación flotante */}
          <motion.div
            animate={{ y: [0, -10, 0]}}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut"}}
            className="rounded-3xl glass-panel p-5"
          >

            {/* Encabezado */}
            <div className="flex items-center justify-center border-b border-border pb-4">

              {/* Título */}
              <span className="font-display text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {t.hero.stackTitle}
              </span>

            </div>

            {/* Lista de tecnologías */}
            <ul className="mt-4 space-y-3">

              {stack.map((item, i) => (

                <motion.li
                  key={item.name}
                  initial={{opacity:0, x:18}}
                  animate={{opacity:1, x:0}}
                  transition={{duration:0.5, delay:0.3 + i *0.09}}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface/50 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
                >
                  {/* Icono */}
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-accent transition-colors group-hover:bg-primary/20">
                    <item.icon className="size-7"/>
                  </span>

                  {/* Información */}
                  <span className="flex-1">
                    <span className="block text-sm font-medium text-foreground">
                      {item.name}
                    </span>

                    <span className="block text-xs text-muted-foreground">
                      {item.meta}
                    </span>
                  </span>

                  {/* Barra de progreso decorativa */}
                  <span className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                    <motion.span
                      initial={{width: 0}}
                      animate={{width: `${70 + i * 6}%`}}
                      transition={{duration: 1.1, delay: 0.5 + i *0.09}}
                      className="block h-full rounded-full bg-primary"
                    />
                  </span>
                </motion.li>
              ))}
            </ul>

          </motion.div>
        </motion.div>

      </div>

    </section>
  );
};

export default Hero;