/**
 * Helper utility functions for I Learn Tutors
 * Common functions used across the application
 */

import { CURRENCY, KEY_STAGES, SUBJECTS, VALIDATION } from "./constants";

/**
 * Format currency in British pounds
 * @param {number} amount - Amount to format
 * @param {string} locale - Locale for formatting (default: en-GB)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, locale = CURRENCY.LOCALE) => {
  if (typeof amount !== "number" || Number.isNaN(amount)) return "£0.00";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: CURRENCY.CODE,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format date in British format
 * @param {Date|string} date - Date to format
 * @param {object} options - Formatting options
 * @returns {string} Formatted date string
 */
export const formatDate = (date, options = {}) => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  if (!(dateObj instanceof Date) || Number.isNaN(dateObj)) return "";

  const defaultOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  };

  return dateObj.toLocaleDateString("en-GB", defaultOptions);
};

/**
 * Format time in British format
 * @param {Date|string} date - Date/time to format
 * @returns {string} Formatted time string
 */
export const formatTime = (date) => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  if (!(dateObj instanceof Date) || Number.isNaN(dateObj)) return "";

  return dateObj.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const validateEmail = (email) => {
  if (!email || typeof email !== "string") return false;
  return VALIDATION.EMAIL.test(email.trim());
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result with isValid and feedback
 */
export const validatePassword = (password) => {
  if (!password || typeof password !== "string") {
    return { isValid: false, feedback: "Password is required" };
  }

  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&]/.test(password),
  };

  const isValid = Object.values(checks).every((check) => check);

  const feedback = !isValid
    ? [
        !checks.length && "At least 8 characters",
        !checks.uppercase && "One uppercase letter",
        !checks.lowercase && "One lowercase letter",
        !checks.number && "One number",
        !checks.special && "One special character (@$!%*?&)",
      ]
        .filter(Boolean)
        .join(", ")
    : "Strong password";

  return { isValid, feedback, checks };
};

/**
 * Generate a random ID
 * @param {number} length - Length of the ID
 * @returns {string} Random ID
 */
export const generateId = (length = 8) => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Debounce function calls
 * @param {function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

/**
 * Throttle function calls
 * @param {function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func.apply(null, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

/**
 * Calculate age from date of birth
 * @param {Date|string} dateOfBirth - Date of birth
 * @returns {number} Age in years
 */
export const calculateAge = (dateOfBirth) => {
  const birth =
    typeof dateOfBirth === "string" ? new Date(dateOfBirth) : dateOfBirth;
  if (!(birth instanceof Date) || Number.isNaN(birth.getTime())) return 0;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return Math.max(0, age);
};

/**
 * Get appropriate key stage for age
 * @param {number} age - Student's age
 * @returns {object|null} Key stage object or null if not found
 */
export const getKeyStageForAge = (age) => {
  if (age >= 3 && age <= 5) return KEY_STAGES.EYFS;
  if (age >= 5 && age <= 7) return KEY_STAGES.KS1;
  if (age >= 7 && age <= 11) return KEY_STAGES.KS2;
  if (age >= 11 && age <= 14) return KEY_STAGES.KS3;
  if (age >= 14 && age <= 16) return KEY_STAGES.KS4;
  if (age >= 16 && age <= 18) return KEY_STAGES.KS5;
  return null;
};

/**
 * Capitalise first letter of each word
 * @param {string} str - String to capitalise
 * @returns {string} Capitalised string
 */
export const capitaliseWords = (str) => {
  if (!str || typeof str !== "string") return "";
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase(),
  );
};

/**
 * Convert text to URL-friendly slug
 * @param {string} text - Text to convert
 * @returns {string} URL slug
 */
export const createSlug = (text) => {
  if (!text || typeof text !== "string") return "";
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim("-");
};

/**
 * Calculate reading time for text
 * @param {string} text - Text to analyse
 * @param {number} wordsPerMinute - Reading speed (default: 200)
 * @returns {number} Reading time in minutes
 */
export const calculateReadingTime = (text, wordsPerMinute = 200) => {
  if (!text || typeof text !== "string") return 0;
  const wordCount = text.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add (default: '...')
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength, suffix = "...") => {
  if (!text || typeof text !== "string") return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - suffix.length) + suffix;
};

/**
 * Convert file size to human readable format
 * @param {number} bytes - File size in bytes
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted file size
 */
export const formatFileSize = (bytes, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / k ** i).toFixed(dm))} ${sizes[i]}`;
};

/**
 * Check if user is on mobile device
 * @returns {boolean} True if mobile device
 */
export const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
};

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export const copyToClipboard = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textArea);
      return success;
    }
  } catch (err) {
    console.error("Failed to copy text: ", err);
    return false;
  }
};

/**
 * Get subject by ID
 * @param {string} subjectId - Subject ID
 * @returns {object|null} Subject object or null if not found
 */
export const getSubjectById = (subjectId) => {
  return (
    Object.values(SUBJECTS).find((subject) => subject.id === subjectId) || null
  );
};

/**
 * Get contrast colour (black or white) for a given background colour
 * @param {string} hexColour - Hex colour code
 * @returns {string} 'black' or 'white'
 */
export const getContrastColour = (hexColour) => {
  if (!hexColour) return "black";

  // Remove # if present
  const hex = hexColour.replace("#", "");

  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.5 ? "black" : "white";
};

/**
 * Local storage helper functions
 */
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (err) {
      console.error(`Error getting item from localStorage: ${key}`, err);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.error(`Error setting item in localStorage: ${key}`, err);
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (err) {
      console.error(`Error removing item from localStorage: ${key}`, err);
      return false;
    }
  },

  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (err) {
      console.error("Error clearing localStorage", err);
      return false;
    }
  },
};

export default {
  formatCurrency,
  formatDate,
  formatTime,
  validateEmail,
  validatePassword,
  generateId,
  debounce,
  throttle,
  calculateAge,
  getKeyStageForAge,
  capitaliseWords,
  createSlug,
  calculateReadingTime,
  truncateText,
  formatFileSize,
  isMobile,
  copyToClipboard,
  getSubjectById,
  getContrastColour,
  storage,
};
