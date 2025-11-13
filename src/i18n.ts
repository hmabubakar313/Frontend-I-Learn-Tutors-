import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: ["en", "es", "ar", "fr", "de"],

    ns: ["translation"],

    defaultNS: "common",

    interpolation: {
      escapeValue: false,
    },

    // react-i18next options
    react: {
      useSuspense: true,
    },
  });

export function setDocumentDirection(lang: string) {
  const dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dir = dir;
  document.documentElement.lang = lang;
}

i18n.on("languageChanged", (lng) => {
  setDocumentDirection(lng);
});

export default i18n;
