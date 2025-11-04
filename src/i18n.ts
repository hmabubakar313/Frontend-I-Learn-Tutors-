import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // backend: {
    //   backendOptions: [
    //     [
    //       {
    //         defaultVersion: "v" + BUILD_DATE, // generate a new version every build to refresh
    //       },
    //     ],
    //   ],
    //   requestOptions: {
    //     cache: "no-store",
    //   },
    // },
    fallbackLng: "en",
    supportedLngs: ["en", "es", "fr", "de"],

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

export default i18n;
