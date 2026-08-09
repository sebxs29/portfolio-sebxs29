// ICONOS
import { FaReact, FaCode, FaJava, FaGitAlt, FaGithub} from "react-icons/fa";
import { RiTailwindCssLine } from "react-icons/ri";
import { SiSpring, SiFirebase, SiPostgresql, SiMongodb, SiVite } from "react-icons/si";
import { GrMysql } from "react-icons/gr";

// COMPONENTES REUTILIZABLES
import { Section, Reveal } from "./Section";

// CONTEXTO
import { useSite } from "@/context/SiteContext";

// CADA GRUPO CORRESPONDE A UNA CATEGORIA
const groups = [
    {
        key: "frontend",
        items: [
            ["React", FaReact],
            ["JSX", FaCode],
            ["Tailwind CSS", RiTailwindCssLine]
        ]
    },
    {
        key: "backend",
        items: [
            ["Java", FaJava],
            ["Spring Boot", SiSpring],
            ["Firebase", SiFirebase]
        ]
    },
    {
        key: "databases",
        items: [
            ["PostgreSQL", SiPostgresql],
            ["MySQL", GrMysql],
            ["MongoDB", SiMongodb]
        ]
    },
    {
        key: "tools",
        items: [
            ["Git", FaGitAlt],
            ["GitHub", FaGithub],
            ["Vite", SiVite]
        ]
    }
]


const Skills = () => {

    // Obtienes el contenido segun el idioma seleccionado
    const { t } = useSite()
  return (
    <Section
        id="skills"
        eyebrow="02"
        title={t.skills.title}
        subtitle={t.skills.subtitle}
    >

        {/*Grid responsive: 1 col movil, 2 col pantallas medianas */}
        <div className="grid gap-6 md:grid-cols-2">

            {groups.map((group, groupIndex) => (

                // Reveal anima cada categoría al entrar en pantalla.
                <Reveal
                    key={group.key}
                    delay={groupIndex *0.08}
                >

                    <div className="h-full rounded-2xl border border-border bg-surface/60 p-7">

                        {/*Nombre de la categoria */}
                        <h3 className="font-display text-xs uppercase tracking-[0.28em] text-accent">
                            {t.skills.categories[group.key]}
                        </h3>

                        {/*Tecnologias de la categoria */}
                        <ul className="mt-6 grid grid-cols-2 gap-3">
                            {group.items.map(([name, Icon]) => (

                                <li
                                    key={`${name}-${group.key}`}
                                    className="flex items-center gap-3 rounded-xl
                                    border border-border bg-background/40 px-3 py-3
                                    transition-all duration-300
                                    hover:-translate-y-0.5
                                    hover:border-accent/40"
                                >
                                    
                                    {/*Icono de la tecnologia */}
                                    <Icon className="size-4 shrink-0 text-accent"/>

                                    {/*Nombre de la tecnologia */}
                                    <span className="truncate text-sm text-foreground">
                                        {name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            ))}
        </div>
    </Section>
  )
}

export default Skills