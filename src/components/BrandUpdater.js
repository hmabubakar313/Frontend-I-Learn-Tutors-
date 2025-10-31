import { useEffect } from "react";
import { convertToUKStandards } from "../utils/britishEnglish";

// Component to update all text content to UK standards
const BrandUpdater = () => {
  useEffect(() => {
    const updateTextContent = () => {
      // Find all text nodes and update them
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null,
        false,
      );

      const textNodes = [];
      let node = walker.nextNode();
      while (node) {
        if (node.nodeValue.trim()) {
          textNodes.push(node);
        }
        node = walker.nextNode();
      }

      textNodes.forEach((textNode) => {
        const originalText = textNode.nodeValue;
        const updatedText = convertToUKStandards(originalText);
        if (originalText !== updatedText) {
          textNode.nodeValue = updatedText;
        }
      });

      // Update placeholder attributes
      const inputElements = document.querySelectorAll(
        "input[placeholder], textarea[placeholder]",
      );
      inputElements.forEach((element) => {
        const originalPlaceholder = element.placeholder;
        const updatedPlaceholder = convertToUKStandards(originalPlaceholder);
        if (originalPlaceholder !== updatedPlaceholder) {
          element.placeholder = updatedPlaceholder;
        }
      });

      // Update title attributes
      const elementsWithTitle = document.querySelectorAll("[title]");
      elementsWithTitle.forEach((element) => {
        const originalTitle = element.title;
        const updatedTitle = convertToUKStandards(originalTitle);
        if (originalTitle !== updatedTitle) {
          element.title = updatedTitle;
        }
      });

      // Update alt attributes
      const elementsWithAlt = document.querySelectorAll("[alt]");
      elementsWithAlt.forEach((element) => {
        const originalAlt = element.alt;
        const updatedAlt = convertToUKStandards(originalAlt);
        if (originalAlt !== updatedAlt) {
          element.alt = updatedAlt;
        }
      });
    };

    // Initial update
    updateTextContent();

    // Set up observer for dynamic content
    const observer = new MutationObserver((mutations) => {
      let shouldUpdate = false;
      mutations.forEach((mutation) => {
        if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
          shouldUpdate = true;
        }
      });
      if (shouldUpdate) {
        setTimeout(updateTextContent, 100); // Delay to ensure content is rendered
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null; // This component doesn't render anything
};

export default BrandUpdater;
