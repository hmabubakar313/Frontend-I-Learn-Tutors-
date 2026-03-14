import document_icon from "@/assets/icons/document.png";
import pdf_icon from "@/assets/icons/pdf.png";
import unknown_icon from "@/assets/icons/unknown.png";
import xml_icon from "@/assets/icons/xml.png";

export function isRTL(language: string): boolean {
  return (
    language == "ar" ||
    language === "he" ||
    language === "fa" ||
    language === "ur"
  );
}

export const filePreviewIcon = (type: "pdf" | "xml" | "docs" | "unknown") => {
  const lowerType = type?.toLowerCase();

  if (lowerType.includes("pdf")) {
    return pdf_icon;
  } else if (lowerType.includes("docs") || lowerType.includes("word")) {
    return document_icon;
  } else if (lowerType.includes("xml")) {
    return xml_icon;
  } else {
    return unknown_icon;
  }
};
