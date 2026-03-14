import type { FieldPath } from "react-hook-form";
import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";
import type { TutorSignupFormType } from "./schema";

export const qualificationOptions: AutocompleteOption[] = [
  {
    label: "tutor-signup:form.qualfication_options.high_school",
    value: "high_school",
  },
  {
    label: "tutor-signup:form.qualfication_options.intermediate",
    value: "intermediate",
  },
  { label: "tutor-signup:form.qualfication_options.diploma", value: "diploma" },
  {
    label: "tutor-signup:form.qualfication_options.bachelors",
    value: "bachelors",
  },
  { label: "tutor-signup:form.qualfication_options.masters", value: "masters" },
  { label: "tutor-signup:form.qualfication_options.mphil", value: "mphil" },
  { label: "tutor-signup:form.qualfication_options.phd", value: "phd" },
  {
    label: "tutor-signup:form.qualfication_options.certification",
    value: "certification",
  },
];

interface SelectionTypes extends AutocompleteOption {
  accent: "accent1" | "accent2" | "accent3";
}

export const otherCertificationOptions: SelectionTypes[] = [
  {
    label: "tesol",
    value: "tesol",
    accent: "accent1",
  },
  {
    label: "child_psychology_basics",
    value: "child_psychology_basics",
    accent: "accent2",
  },
  {
    label: "online_teaching",
    value: "online_teaching",
    accent: "accent3",
  },
  {
    label: "sen_training",
    value: "sen_training",
    accent: "accent3",
  },
  {
    label: "dbs",
    value: "dbs",
    accent: "accent3",
  },
  {
    label: "safeguarding",
    value: "safeguarding",
    accent: "accent3",
  },
];

export const ageGroupOptions: SelectionTypes[] = [
  {
    label: "preschool",
    value: "preschool",
    accent: "accent1",
  },
  {
    label: "primary",
    value: "primary",
    accent: "accent2",
  },
  {
    label: "school",
    value: "school",
    accent: "accent3",
  },

  {
    label: "adult",
    value: "adult",
    accent: "accent3",
  },
];

export const teachingSubjectOptions: SelectionTypes[] = [
  {
    label: "math",
    value: "math",
    accent: "accent1",
  },
  {
    label: "science",
    value: "science",
    accent: "accent2",
  },
  {
    label: "english",
    value: "english",
    accent: "accent3",
  },
  {
    label: "history",
    value: "history",
    accent: "accent3",
  },
  {
    label: "geography",
    value: "geography",
    accent: "accent3",
  },
  {
    label: "physics",
    value: "physics",
    accent: "accent3",
  },
  {
    label: "chemistry",
    value: "chemistry",
    accent: "accent3",
  },
  {
    label: "biology",
    value: "biology",
    accent: "accent3",
  },
  {
    label: "computer_science",
    value: "computer_science",
    accent: "accent3",
  },
  {
    label: "art",
    value: "art",
    accent: "accent3",
  },
  {
    label: "music",
    value: "music",
    accent: "accent3",
  },
  {
    label: "languages",
    value: "languages",
    accent: "accent3",
  },
  {
    label: "sign_language",
    value: "sign_language",
    accent: "accent3",
  },
  {
    label: "special_education",
    value: "special_education",
    accent: "accent3",
  },
  {
    label: "test_preparation",
    value: "test_preparation",
    accent: "accent3",
  },
  {
    label: "coding",
    value: "coding",
    accent: "accent3",
  },
  {
    label: "web_development",
    value: "web_development",
    accent: "accent3",
  },
  {
    label: "graphic_design",
    value: "graphic_design",
    accent: "accent3",
  },
  {
    label: "psychology",
    value: "psychology",
    accent: "accent3",
  },
  {
    label: "economics",
    value: "economics",
    accent: "accent3",
  },
  {
    label: "sociology",
    value: "sociology",
    accent: "accent3",
  },
  {
    label: "law",
    value: "law",
    accent: "accent3",
  },
  {
    label: "philosophy",
    value: "philosophy",
    accent: "accent3",
  },
  {
    label: "business_studies",
    value: "business_studies",
    accent: "accent3",
  },
];

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

const dayLabels: Record<DayKey, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
};

// Build current week metadata (Mon–Sat) with date numbers
export const buildWeekWorklyDays = (): {
  key: DayKey;
  label: string;
  dateNum: number;
  isToday: boolean;
}[] => {
  const today = new Date();
  const todayDow = (today.getDay() + 6) % 7; // Mon=0 ... Sun=6
  const monday = new Date(today);
  monday.setDate(today.getDate() - todayDow);

  const keys: DayKey[] = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  return keys.map((key, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    return {
      key,
      label: dayLabels[key],
      dateNum: d.getDate(),
      isToday:
        d.getFullYear() === today.getFullYear() &&
        d.getMonth() === today.getMonth() &&
        d.getDate() === today.getDate(),
    };
  });
};

export const currencyOptions: AutocompleteOption[] = [
  { label: "AED", value: "AED" }, // UAE Dirham
  { label: "AFN", value: "AFN" }, // Afghan Afghani
  { label: "ALL", value: "ALL" }, // Albanian Lek
  { label: "AMD", value: "AMD" }, // Armenian Dram
  { label: "ANG", value: "ANG" }, // Netherlands Antillean Guilder
  { label: "AOA", value: "AOA" }, // Angolan Kwanza
  { label: "ARS", value: "ARS" }, // Argentine Peso
  { label: "AUD", value: "AUD" }, // Australian Dollar
  { label: "AWG", value: "AWG" }, // Aruban Florin
  { label: "AZN", value: "AZN" }, // Azerbaijani Manat
  { label: "BAM", value: "BAM" }, // Bosnia-Herzegovina Convertible Mark
  { label: "BBD", value: "BBD" }, // Barbadian Dollar
  { label: "BDT", value: "BDT" }, // Bangladeshi Taka
  { label: "BGN", value: "BGN" }, // Bulgarian Lev
  { label: "BHD", value: "BHD" }, // Bahraini Dinar
  { label: "BIF", value: "BIF" }, // Burundian Franc
  { label: "BMD", value: "BMD" }, // Bermudan Dollar
  { label: "BND", value: "BND" }, // Brunei Dollar
  { label: "BOB", value: "BOB" }, // Bolivian Boliviano
  { label: "BRL", value: "BRL" }, // Brazilian Real
  { label: "BSD", value: "BSD" }, // Bahamian Dollar
  { label: "BTN", value: "BTN" }, // Bhutanese Ngultrum
  { label: "BWP", value: "BWP" }, // Botswanan Pula
  { label: "BYN", value: "BYN" }, // Belarusian Ruble
  { label: "BZD", value: "BZD" }, // Belize Dollar
  { label: "CAD", value: "CAD" }, // Canadian Dollar
  { label: "CDF", value: "CDF" }, // Congolese Franc
  { label: "CHF", value: "CHF" }, // Swiss Franc
  { label: "CLP", value: "CLP" }, // Chilean Peso
  { label: "CNY", value: "CNY" }, // Chinese Yuan
  { label: "COP", value: "COP" }, // Colombian Peso
  { label: "CRC", value: "CRC" }, // Costa Rican Colón
  { label: "CUP", value: "CUP" }, // Cuban Peso
  { label: "CVE", value: "CVE" }, // Cape Verdean Escudo
  { label: "CZK", value: "CZK" }, // Czech Republic Koruna
  { label: "DJF", value: "DJF" }, // Djiboutian Franc
  { label: "DKK", value: "DKK" }, // Danish Krone
  { label: "DOP", value: "DOP" }, // Dominican Peso
  { label: "DZD", value: "DZD" }, // Algerian Dinar
  { label: "EGP", value: "EGP" }, // Egyptian Pound
  { label: "ERN", value: "ERN" }, // Eritrean Nakfa
  { label: "ETB", value: "ETB" }, // Ethiopian Birr
  { label: "EUR", value: "EUR" }, // Euro
  { label: "FJD", value: "FJD" }, // Fijian Dollar
  { label: "FKP", value: "FKP" }, // Falkland Islands Pound
  { label: "GBP", value: "GBP" }, // British Pound Sterling
  { label: "GEL", value: "GEL" }, // Georgian Lari
  { label: "GHS", value: "GHS" }, // Ghanaian Cedi
  { label: "GIP", value: "GIP" }, // Gibraltar Pound
  { label: "GMD", value: "GMD" }, // Gambian Dalasi
  { label: "GNF", value: "GNF" }, // Guinean Franc
  { label: "GTQ", value: "GTQ" }, // Guatemalan Quetzal
  { label: "GYD", value: "GYD" }, // Guyanaese Dollar
  { label: "HKD", value: "HKD" }, // Hong Kong Dollar
  { label: "HNL", value: "HNL" }, // Honduran Lempira
  { label: "HRK", value: "HRK" }, // Croatian Kuna
  { label: "HTG", value: "HTG" }, // Haitian Gourde
  { label: "HUF", value: "HUF" }, // Hungarian Forint
  { label: "IDR", value: "IDR" }, // Indonesian Rupiah
  { label: "ILS", value: "ILS" }, // Israeli New Sheqel
  { label: "INR", value: "INR" }, // Indian Rupee
  { label: "IQD", value: "IQD" }, // Iraqi Dinar
  { label: "IRR", value: "IRR" }, // Iranian Rial
  { label: "ISK", value: "ISK" }, // Icelandic Króna
  { label: "JMD", value: "JMD" }, // Jamaican Dollar
  { label: "JOD", value: "JOD" }, // Jordanian Dinar
  { label: "JPY", value: "JPY" }, // Japanese Yen
  { label: "KES", value: "KES" }, // Kenyan Shilling
  { label: "KGS", value: "KGS" }, // Kyrgystani Som
  { label: "KHR", value: "KHR" }, // Cambodian Riel
  { label: "KMF", value: "KMF" }, // Comorian Franc
  { label: "KPW", value: "KPW" }, // North Korean Won
  { label: "KRW", value: "KRW" }, // South Korean Won
  { label: "KWD", value: "KWD" }, // Kuwaiti Dinar
  { label: "KYD", value: "KYD" }, // Cayman Islands Dollar
  { label: "KZT", value: "KZT" }, // Kazakhstani Tenge
  { label: "LAK", value: "LAK" }, // Laotian Kip
  { label: "LBP", value: "LBP" }, // Lebanese Pound
  { label: "LKR", value: "LKR" }, // Sri Lankan Rupee
  { label: "LRD", value: "LRD" }, // Liberian Dollar
  { label: "LSL", value: "LSL" }, // Lesotho Loti
  { label: "LYD", value: "LYD" }, // Libyan Dinar
  { label: "MAD", value: "MAD" }, // Moroccan Dirham
  { label: "MDL", value: "MDL" }, // Moldovan Leu
  { label: "MGA", value: "MGA" }, // Malagasy Ariary
  { label: "MKD", value: "MKD" }, // Macedonian Denar
  { label: "MMK", value: "MMK" }, // Myanma Kyat
  { label: "MNT", value: "MNT" }, // Mongolian Tugrik
  { label: "MOP", value: "MOP" }, // Macanese Pataca
  { label: "MRU", value: "MRU" }, // Mauritanian Ouguiya
  { label: "MUR", value: "MUR" }, // Mauritian Rupee
  { label: "MVR", value: "MVR" }, // Maldivian Rufiyaa
  { label: "MWK", value: "MWK" }, // Malawian Kwacha
  { label: "MXN", value: "MXN" }, // Mexican Peso
  { label: "MYR", value: "MYR" }, // Malaysian Ringgit
  { label: "MZN", value: "MZN" }, // Mozambican Metical
  { label: "NAD", value: "NAD" }, // Namibian Dollar
  { label: "NGN", value: "NGN" }, // Nigerian Naira
  { label: "NIO", value: "NIO" }, // Nicaraguan Córdoba
  { label: "NOK", value: "NOK" }, // Norwegian Krone
  { label: "NPR", value: "NPR" }, // Nepalese Rupee
  { label: "NZD", value: "NZD" }, // New Zealand Dollar
  { label: "OMR", value: "OMR" }, // Omani Rial
  { label: "PAB", value: "PAB" }, // Panamanian Balboa
  { label: "PEN", value: "PEN" }, // Peruvian Nuevo Sol
  { label: "PGK", value: "PGK" }, // Papua New Guinean Kina
  { label: "PHP", value: "PHP" }, // Philippine Peso
  { label: "PKR", value: "PKR" }, // Pakistani Rupee
  { label: "PLN", value: "PLN" }, // Polish Zloty
  { label: "PYG", value: "PYG" }, // Paraguayan Guarani
  { label: "QAR", value: "QAR" }, // Qatari Rial
  { label: "RON", value: "RON" }, // Romanian Leu
  { label: "RSD", value: "RSD" }, // Serbian Dinar
  { label: "RUB", value: "RUB" }, // Russian Ruble
  { label: "RWF", value: "RWF" }, // Rwandan Franc
  { label: "SAR", value: "SAR" }, // Saudi Riyal
  { label: "SBD", value: "SBD" }, // Solomon Islands Dollar
  { label: "SCR", value: "SCR" }, // Seychellois Rupee
  { label: "SDG", value: "SDG" }, // Sudanese Pound
  { label: "SEK", value: "SEK" }, // Swedish Krona
  { label: "SGD", value: "SGD" }, // Singapore Dollar
  { label: "SHP", value: "SHP" }, // Saint Helena Pound
  { label: "SLL", value: "SLL" }, // Sierra Leonean Leone
  { label: "SOS", value: "SOS" }, // Somali Shilling
  { label: "SRD", value: "SRD" }, // Surinamese Dollar
  { label: "SSP", value: "SSP" }, // South Sudanese Pound
  { label: "STD", value: "STD" }, // São Tomé and Príncipe Dobra
  { label: "SYP", value: "SYP" }, // Syrian Pound
  { label: "SZL", value: "SZL" }, // Swazi Lilangeni
  { label: "THB", value: "THB" }, // Thai Baht
  { label: "TJS", value: "TJS" }, // Tajikistani Somoni
  { label: "TMT", value: "TMT" }, // Turkmenistani Manat
  { label: "TND", value: "TND" }, // Tunisian Dinar
  { label: "TOP", value: "TOP" }, // Tongan Paʻanga
  { label: "TRY", value: "TRY" }, // Turkish Lira
  { label: "TTD", value: "TTD" }, // Trinidad and Tobago Dollar
  { label: "TWD", value: "TWD" }, // New Taiwan Dollar
  { label: "TZS", value: "TZS" }, // Tanzanian Shilling
  { label: "UAH", value: "UAH" }, // Ukrainian Hryvnia
  { label: "UGX", value: "UGX" }, // Ugandan Shilling
  { label: "USD", value: "USD" }, // United States Dollar
  { label: "UYU", value: "UYU" }, // Uruguayan Peso
  { label: "UZS", value: "UZS" }, // Uzbekistan Som
  { label: "VES", value: "VES" }, // Venezuelan Bolívar
  { label: "VND", value: "VND" }, // Vietnamese Dong
  { label: "VUV", value: "VUV" }, // Vanuatu Vatu
  { label: "WST", value: "WST" }, // Samoan Tala
  { label: "XAF", value: "XAF" }, // CFA Franc BEAC
  { label: "XCD", value: "XCD" }, // East Caribbean Dollar
  { label: "XOF", value: "XOF" }, // CFA Franc BCEAO
  { label: "XPF", value: "XPF" }, // CFP Franc
  { label: "YER", value: "YER" }, // Yemeni Rial
  { label: "ZAR", value: "ZAR" }, // South African Rand
  { label: "ZMW", value: "ZMW" }, // Zambian Kwacha
  { label: "ZWL", value: "ZWL" }, // Zimbabwean Dollar
];

export const stepFields: Record<number, FieldPath<TutorSignupFormType>[]> = {
  1: [
    "username",
    "email",
    "dob",
    "gender",
    "phoneData.dirtyPhoneNumber",
    "address_line1",
    "city",
    "postal_code",
    "country",
  ],
  2: [
    "experience_years",
    "bio",
    "cv",
    "qualification",
    "other_certifications",
    "age_group",
    "teaching_subjects",
  ],
  3: [
    "profile_picture",
    "government_id",
    "dbs_check",
    "dbs_issue_date",
    "dbs_reason",
    "certificate_number",
    "gdpr_and_safeguard",
    "payment_terms",
    "upload_consent",
    "signature",
  ],
  4: ["hourly_rate", "currency"],
  5: ["email", "username", "password", "confirm_password"],
};

export const defaultValues: TutorSignupFormType = {
  username: "",
  phoneData: {
    countryData: undefined,
    dirtyPhoneNumber: "",
    rawPhoneNumber: 0,
  },
  gender: undefined,
  email: "",
  dob: "",
  address_line1: "",
  address_line2: "",
  city: "",
  postal_code: "",
  country: undefined,
  experience_years: "",
  qualification: undefined,
  other_certifications: [],
  age_group: [],
  teaching_subjects: [],
  cv: null,
  bio: "",
  dbs_check: null,
  dbs_issue_date: "",
  dbs_reason: "",
  certificate_number: "",
  certificate: null,
  profile_picture: null,
  government_id: null,
  availability: {
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: [],
  },
  customAvailabilityNote: "",
  gdpr_and_safeguard: false,
  payment_terms: false,
  upload_consent: false,
  hourly_rate: "",
  password: "",
  confirm_password: "",
  currency: {
    label: "USD",
    value: "USD",
  },
  signature: "",
};
