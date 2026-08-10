// IMAGENES
import project1 from "@/assets/project-1.png"
import project2 from "@/assets/project-2.png"

// CONTEXTO
import { useSite } from "@/context/SiteContext"

// COMPONENTES
import { Section, Reveal } from "./Section"
import { Button } from "../ui/button"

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
                                alt={`${project.name} project preview`}
                                loading="lazy"
                                width={1280}
                                height={800}
                                className="aspect-[16/10] w-full object-cover transition-transform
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
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="rounded-lg border-border"
                                    render={
                                        <a
                                            href={meta[i].github}

                                            // Abre el repositorio en una nueva pestaña
                                            target="_blank"

                                            // Evita que la nueva pestaña tenga acceso a la página original
                                            rel="noopener noreferrer"
                                        />
                                    }
                                >
                                    <FaGithub className="size-4"/>
                                    {t.projects.code}
                                </Button>

                                {/* DEMO, SOLO SI EL PROYECTO TIENE UNA */}
                                {meta[i].demo && (
                                    <Button
                                        size="sm"
                                        className="rounded-lg bg-primary hover:bg-primary-hover"
                                        render={
                                            <a
                                                href={meta[i].demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            />
                                        }
                                    >
                                        <FaExternalLinkAlt className="size-4"/>
                                        {t.projects.demo}
                                    </Button>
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