import { useCallback, useEffect, useState } from "react";
import { content } from "@/content";
import { SiteContext } from "./site-context";

export function SiteProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem("theme");
    return storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : "dark";
  });
  const [lang, setLang] = useState(() => {
    const storedLang = window.localStorage.getItem("lang");
    return storedLang === "en" || storedLang === "es" ? storedLang : "en";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("lang", lang);
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((previousTheme) =>
      previousTheme === "dark" ? "light" : "dark"
    );
  }, []);

  return (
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
  );
}
