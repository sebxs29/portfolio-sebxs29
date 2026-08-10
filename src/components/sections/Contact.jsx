// DATOS
import { profile } from "@/data/profile"

// COMPONENTES
import { Reveal } from "./Section"
import { Button } from "../ui/button"

// CONTEXTO
import { useSite } from "@/context/SiteContext"

// ICONOS
import { MdOutlineAlternateEmail } from "react-icons/md"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { FiArrowUpRight } from "react-icons/fi"

const Contact = () => {

    // TEXTO SEGÚN EL IDIOMA
    const { t } = useSite()

    // DATOS DE LOS ENLACES
    const links = [
        {
            label: t.contact.emailLabel,
            value: profile.email,
            href: `mailto:${profile.email}`,
            icon: MdOutlineAlternateEmail
        },
        {
            label: t.contact.githubLabel,
            value: "@sebxs29",
            href: profile.github,
            icon: FaGithub
        },
        {
            label: t.contact.linkedinLabel,
            value: "in/sebxs29",
            href: profile.linkedin,
            icon: FaLinkedin
        }
    ]

  return (
    <section
        id="contact"
        className="mx-auto w-full max-w-6xl px-6 py-24 md:py-29"
    >
        <Reveal>
            {/* CONTENEDOR CUADRADO */}
            <div className="relative overflow-hidden rounded-3xl border border-border
                bg-surface/60 p-10 md:p-16"
            >
                <div
                    // CIRCULO AZUL DERECHA ARRIBA
                    aria-hidden
                    className="pointer-events-none absolute -top-24 right-0 h-72 w-72
                        rounded-full bg-primary/20 blur-[120px]"
                />

                <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr]">
                    
                    {/* INFORMACIÓN PRINCIPAL */}
                    <div>
                        <span className="font-display text-xs uppercase tracking-[0.3em] text-accent">
                            04
                        </span>

                        <h2 className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
                            {t.contact.title}
                        </h2>
                        
                        <p className="mt-4 max-w-md text-base text-muted-foreground">
                            {t.contact.subtitle}
                        </p>

                        {/* BOTÓN PRINCIPAL DE EMAIL */}
                        <Button
                            size="lg"
                            className="mt-8 rounded-xl bg-primary hover:bg-primary-hover"
                            render={
                                <a
                                    href={`mailto:${profile.email}`}
                                />
                            }
                        >
                            <MdOutlineAlternateEmail className="size-4"/>
                            {t.contact.cta}
                        </Button>
                    </div>
                    

                    {/* ENLACES */}
                    <ul className="space-y-3">
                        {links.map((link) => (
                            <li key={link.label}>

                                <a
                                    href={link.href}

                                    // Solo enlaces externos abren nueva pestaña
                                    target={
                                        link.href.startsWith("http")
                                            ? "_blank"
                                            : undefined
                                    }

                                    // Seguridad al abrir enlaces externos
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-4 rounded-2xl border border-border
                                        bg-background/40 p-5 transition-all duration-300
                                        hover:-translate-y-0.5 hover:border-accent/40"
                                >

                                    {/* ICONO */}
                                    <span className="flex size-10 items-center justify-center
                                        rounded-xl bg-primary/10 text-accent"
                                    >
                                        <link.icon className="size-5"/>
                                    </span>

                                    {/* INFORMACION */}
                                    <span className="min-w-0 flex-1">

                                        <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                            {link.label}
                                        </span>

                                        <span className="block truncate text-sm text-foreground">
                                            {link.value}
                                        </span>
                                    </span>

                                    {/* FLECHA*/}
                                    <FiArrowUpRight className="size-4 text-muted-foreground transition-all
                                        group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                                    />
                                </a>

                            </li>
                        ))}

                    </ul>
                </div>
            </div>
        </Reveal>
    </section>
  )
}

export default Contact