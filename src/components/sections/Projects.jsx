// IMAGENES
import project1 from "@/assets/project-1.png"
import project2 from "@/assets/project-2.png"
import project3 from "@/assets/project-3.png"

// CONTEXTO
import { useSite } from "@/context/useSite"

// COMPONENTES
import { Section, Reveal } from "./Section"
import { ButtonLink } from "../ui/button-link"

// ICONOS
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"


// TECNOLOGIAS
const meta = [
    {
        image: project1,
        tech: ["React", "Vite", "Firebase", "JavaScript"],
        github: "https://github.com/sebxs29/quito-care-react",
        demo: "https://quitocare1.netlify.app/"
    },
    {
        image: project2,
        tech: ["Java", "JavaFX", "PostgreSQL", "Maven"],
        github: "https://github.com/sebxs29/sistema-gimnasio"
    },
    {
        image: project3,
        tech: ["React", "Vite", "Java", "Spring Boot", "PostgreSQL", "Tailwind CSS"],
        github: "https://github.com/sebxs29/personal-finance",
        demo: "https://personal-finance29.vercel.app/"
    }
]


const Projects = () => {

    // TEXTO SEGÚN EL IDIOMA
    const { t } = useSite()
    
  return (
    
    <Section
        id="projects"
        eyebrow="03"
        title={t.projects.title}
        subtitle={t.projects.subtitle}
    >

        <div className="grid gap-8 lg:grid-cols-2">
            {t.projects.items.map((project, i) => (
                
                <Reveal
                    key={project.name}
                    delay={i *0.1}
                >
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_30px_80px_-50px_var(--primary)]">

                        {/* IMAGEN DEL PROYECTO*/}
                        <div className="relative overflow-hidden border-b border-border">
                            <img
                                src={meta[i].image}
                                alt={t.projects.previewAlt.replace("{name}", project.name)}
                                loading="lazy"
                                width={1280}
                                height={800}
                                className="aspect-16/10 w-full object-cover transition-transform
                                    duration-700 group-hover:scale-[1.04]"
                            />
                        </div>

                        {/* INFORMACION DEL PROYECTO */}
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-foreground">
                                {project.name}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {project.description}
                            </p>

                            {/* TECNOLOGIAS */}
                            <div className="mt-5 flex flex-wrap gap-2">
                                {meta[i].tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-border bg-background/40 px-3 py-1 text-xs text-muted-foreground"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* ENLACES */}
                            <div className="mt-6 flex flex-wrap gap-3">

                                {/* GITHUB */}
                                <ButtonLink
                                    size="sm"
                                    variant="outline"
                                    className="rounded-lg border-border"
                                    href={meta[i].github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaGithub className="size-4"/>
                                    {t.projects.code}
                                </ButtonLink>

                                {/* DEMO, SOLO SI EL PROYECTO TIENE UNA */}
                                {meta[i].demo && (
                                    <ButtonLink
                                        size="sm"
                                        className="rounded-lg bg-primary hover:bg-primary-hover"
                                        href={meta[i].demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <FaExternalLinkAlt className="size-4"/>
                                        {t.projects.demo}
                                    </ButtonLink>
                                )}
                            </div>
                        </div>

                    </article>
                </Reveal>
            ))}
        </div>
    </Section>
  )
}

export default Projects