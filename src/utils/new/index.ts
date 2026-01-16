export function isRTL(language: string): boolean {
  return (
    language == "ar" ||
    language === "he" ||
    language === "fa" ||
    language === "ur"
  );
}
