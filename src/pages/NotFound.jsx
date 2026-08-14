// ANIMACIONES
import { motion } from "motion/react"

// ICONOS
import { ArrowLeft, TriangleAlert } from "lucide-react"

// COMPONENTES
import { Button } from "@/components/ui/button"

// CONTEXTO
import { useSite } from "@/context/SiteContext"

const NotFound = () => {

    // TEXTOS SEGÚN EL IDIOMA
    const { t } = useSite()

    return (
        <main className="flex min-h-screen items-center justify-center overflow-hidden px-6">

            {/* BRILLO DE FONDO */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2
                h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2
                rounded-full bg-primary/10 blur-[120px]"
            />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex max-w-lg flex-col items-center text-center"
            >

                {/* ICONO */}
                <span
                    className="flex size-16 items-center justify-center
                    rounded-2xl border border-border
                    bg-primary/10 text-accent"
                >
                    <TriangleAlert className="size-7" />
                </span>

                {/* CODIGO DEL ERROR */}
                <span className="mt-8 font-display text-7xl font-bold text-gradient">
                    404
                </span>

                {/* TITULO */}
                <h1 className="mt-4 text-3xl font-semibold text-foreground md:text-4xl">
                    {t.notFound.title}
                </h1>

                {/* DESCRIPCION */}
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                    {t.notFound.description}
                </p>

                {/* BOTON */}
                <Button
                    size="lg"
                    className="mt-8 group rounded-xl bg-primary hover:bg-primary-hover"
                    render={<a href="/" />}
                >
                    <ArrowLeft
                        className="size-4 transition-transform duration-200
                        group-hover:-translate-x-0.5"
                    />

                    {t.notFound.back}
                </Button>

            </motion.div>

        </main>
    )
}

export default NotFound