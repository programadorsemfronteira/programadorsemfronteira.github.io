"use client";

import { useEffect } from "react";

function detectedLocale() {
  const languages = navigator.languages.map((language) => language.toLowerCase());
  if (languages.some((language) => language === "pt-br" || language.startsWith("pt"))) return "pt-br";
  if (languages.some((language) => language.startsWith("es"))) return "es";
  return "en";
}

export function LanguageRedirect({ destination = "" }: { destination?: string }) {
  useEffect(() => { window.location.replace(`/${detectedLocale()}${destination}/`); }, [destination]);
  return <main className="min-h-screen grid place-items-center"><a href={`/en${destination}/`}>Continue to portfolio</a></main>;
}
