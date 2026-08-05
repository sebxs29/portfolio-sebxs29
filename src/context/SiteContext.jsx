import { createContext, useCallback, useContext, useEffect, useState } from "react";

import { content } from "@/content";


const SiteContext = createContext(null)

export function SiteProvider ({children}) {

    // TEMA
    const [ theme, setTheme ] = useState("dark")

    // IDIOMA
    const [ lang, setLang ] = useState("en")

    // CARGAR TEMA, IDIOMA GUARDADOS
    useEffect(() => {
        const storedTheme = window.localStorage.getItem("theme")

        const storedLang = window.localStorage.getItem("lang")

        if (storedTheme === "light" || storedTheme === "dark") {
            setTheme(storedTheme)
        }

        if (storedLang === "en" || storedLang === "es") {
            setLang(storedLang)
        }
    }, [])

    // CUANDO CAMBIA EL TEMA
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark")
        localStorage.setItem("theme", theme)
    }, [theme])

    // CUANDO CAMBIA EL IDIOMA
    useEffect(() => {
        document.documentElement.lang = lang
        localStorage.setItem("lang", lang)
    }, [lang])

    // CAMBIA ENTRE DARK Y LIGHT
    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"))
    }, [])


    return(
        <SiteContext.Provider
            value={{
                theme,
                toggleTheme,
                lang,
                setLang,
                t: content[lang],
            }}
        >
            {children}
        </SiteContext.Provider>
    )
}
    // HOOK PARA EL CONTEXTO
    export function useSite() {
        const ctx = useContext(SiteContext);

        // EVITAR CONTEXTO FUERA DEL PROVIDER
        if(!ctx) {
            throw new Error("useSite must be used within SiteProvider")
        }
        return ctx;
    }
