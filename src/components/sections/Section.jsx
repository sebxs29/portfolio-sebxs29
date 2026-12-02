// ANIMACIONES
import { motion } from "motion/react";

// UTILIDADES
import { cn } from "@/lib/utils";

/*Componente Reveal - Agrega una animacion de entrada a cualquier ellemento */

export function Reveal({
    children,
    delay = 0,
    className
}) {
    return (
        <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{ opacity: 1, y: 0}}
            viewport={{
                once: true,
                margin: "-80px"
            }}

            transition={{
                duration: 0.6,
                delay,
                ease: [0.22, 1, 0.36, 1]
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

/* Componente Section - Plantilla reutilizable para todas las secciones*/

export function Section({
    id, eyebrow, title, subtitle, children, className
}) {
    return(
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn(
                "mx-auto w-full max-w-6xl px-6 py-10 md:py-14",
                className
            )}
        >
            {/*Encabezado de la seccion */}
            <Reveal className="mb-14 max-w-2xl">

                {/*Numero de la seccion(01, 02, 03..) */}
                {eyebrow && (
                    <span className="font-display text-xs uppercase tracking-[0.3em] text-accent">
                        {eyebrow}
                    </span>
                )}

                {/*Titulo */}
                <h2 id={`${id}-title`} className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
                    {title}
                </h2>

                {/*Descripcion */}
                {subtitle && (
                    <p className="mt-4 text-base text-muted-foreground">
                        {subtitle}
                    </p>
                )}

            </Reveal>

            {/*Contenido de la seccion */}
            {children}

        </section>
    )
}