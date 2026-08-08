// IDIOMA Y CONTENIDO
import { useSite } from "@/context/SiteContext";

// COMPONENTES REUTILIZABLES
import { Section, Reveal } from "./Section";

import React from 'react'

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

    </Section>
  )
}

export default About
