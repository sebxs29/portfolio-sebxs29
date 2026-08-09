// IDIOMA Y CONTENIDO
import { useSite } from "@/context/SiteContext";

// COMPONENTES REUTILIZABLES
import { Section, Reveal } from "./Section";

// ICONOS
import { RiUserStarLine } from "react-icons/ri";
import { LuGraduationCap, LuPuzzle } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";


// LISTA DE ICONOS
const icons = [RiUserStarLine, LuGraduationCap, FaRegHeart, LuPuzzle]

const About = () => {

    // Obtienes el contenido segun el idioma seleccionado
    const { t } = useSite()
  return (
    <Section
        id="about"
        eyebrow="01"
        title={t.about.title}
        subtitle={t.about.subtitle}
    >
        {/*Grid responsive en tarjetas */}
        <div className="grid gap-6 sm:grid-cols-2">
            {t.about.cards.map((card, i) => {
                
                // Selecciona el icono segun la posicion de la tarjeta
                const Icon = icons[i]

                return (

                    // Reveal anima cada categoría al entrar en pantalla
                    <Reveal
                        key={card.title}
                        delay={i * 0.08}
                    >

                        {/* Tarjeta de informacion */}
                        <article
                            className="group h-full rounded-2xl border border-border
                                bg-surface/60 p-7 transition-all duration-300
                                hover:-translate-y-1
                                hover:border-accent/40
                                hover:shadow-[0_24px_60px_-35px_var(--primary)]"
                        >

                            {/* Icono */}
                            <span
                                className="flex size-11 items-center justify-center
                                    rounded-xl bg-primary/10 text-accent transition-colors
                                    group-hover:bg-primary/20"
                            >
                                <Icon className="size-5"/>
                            </span>

                            {/*Titulo */}
                            <h3 className="mt-5 text-lg font-semibold text-foreground">
                                {card.title}
                            </h3>

                            {/*Descripcion */}
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {card.body}
                            </p>

                        </article>

                    </Reveal>
                )
            })}
        </div>
    </Section>
  )
}

export default About
