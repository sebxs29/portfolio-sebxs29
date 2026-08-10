// CONTEXTO
import { useSite } from "@/context/SiteContext";

// INFORMACIÓN GENERAL
import { profile } from "@/data/profile";


const Footer = () => {

    // TEXTO SEGÚN EL IDIOMA
    const { t } = useSite()

  return (
    <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center
            justify-between gap-3 px-6 py-10 sm:flex-row"
        >
            <a 
                href="#home"
                className="font-display text-sm tracking-[0.18em] text-foreground font-semibold">
                    {profile.initials}
                <span className="text-accent">
                    .
                </span>
            </a>

            {/* COPYRIGHT DINÁMICO */}
            <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
            </p>

            {/* TEXTO DEL FOOTER SEGÚN IDIOMA */}
            <p className="text-xs text-muted-foreground">
                {t.footer.built}
            </p>
        </div>
    </footer>
  )
}

export default Footer