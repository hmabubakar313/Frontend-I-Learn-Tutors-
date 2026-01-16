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
  { label: "currency.aed", value: "AED" }, // UAE Dirham
  { label: "currency.afn", value: "AFN" }, // Afghan Afghani
  { label: "currency.all", value: "ALL" }, // Albanian Lek
  { label: "currency.amd", value: "AMD" }, // Armenian Dram
  { label: "currency.ang", value: "ANG" }, // Netherlands Antillean Guilder
  { label: "currency.aoa", value: "AOA" }, // Angolan Kwanza
  { label: "currency. ars", value: "ARS" }, // Argentine Peso
  { label: "currency.aud", value: "AUD" }, // Australian Dollar
  { label: "currency.awg", value: "AWG" }, // Aruban Florin
  { label: "currency.azn", value: "AZN" }, // Azerbaijani Manat
  { label: "currency.bam", value: "BAM" }, // Bosnia-Herzegovina Convertible Mark
  { label: "currency.bbd", value: "BBD" }, // Barbadian Dollar
  { label: "currency.bdt", value: "BDT" }, // Bangladeshi Taka
  { label: "currency.bgn", value: "BGN" }, // Bulgarian Lev
  { label: "currency.bhd", value: "BHD" }, // Bahraini Dinar
  { label: "currency.bif", value: "BIF" }, // Burundian Franc
  { label: "currency.bmd", value: "BMD" }, // Bermudan Dollar
  { label: "currency.bnd", value: "BND" }, // Brunei Dollar
  { label: "currency.bob", value: "BOB" }, // Bolivian Boliviano
  { label: "currency.brl", value: "BRL" }, // Brazilian Real
  { label: "currency.bsd", value: "BSD" }, // Bahamian Dollar
  { label: "currency.btn", value: "BTN" }, // Bhutanese Ngultrum
  { label: "currency.bwp", value: "BWP" }, // Botswanan Pula
  { label: "currency.byn", value: "BYN" }, // Belarusian Ruble
  { label: "currency.bzd", value: "BZD" }, // Belize Dollar
  { label: "currency.cad", value: "CAD" }, // Canadian Dollar
  { label: "currency.cdf", value: "CDF" }, // Congolese Franc
  { label: "currency.chf", value: "CHF" }, // Swiss Franc
  { label: "currency.clp", value: "CLP" }, // Chilean Peso
  { label: "currency.cny", value: "CNY" }, // Chinese Yuan
  { label: "currency.cop", value: "COP" }, // Colombian Peso
  { label: "currency.crc", value: "CRC" }, // Costa Rican Colón
  { label: "currency.cup", value: "CUP" }, // Cuban Peso
  { label: "currency.cve", value: "CVE" }, // Cape Verdean Escudo
  { label: "currency.czk", value: "CZK" }, // Czech Republic Koruna
  { label: "currency.djf", value: "DJF" }, // Djiboutian Franc
  { label: "currency.dkk", value: "DKK" }, // Danish Krone
  { label: "currency.dop", value: "DOP" }, // Dominican Peso
  { label: "currency.dzd", value: "DZD" }, // Algerian Dinar
  { label: "currency.egp", value: "EGP" }, // Egyptian Pound
  { label: "currency.ern", value: "ERN" }, // Eritrean Nakfa
  { label: "currency. etb", value: "ETB" }, // Ethiopian Birr
  { label: "currency. eur", value: "EUR" }, // Euro
  { label: "currency.fjd", value: "FJD" }, // Fijian Dollar
  { label: "currency.fkp", value: "FKP" }, // Falkland Islands Pound
  { label: "currency.gbp", value: "GBP" }, // British Pound Sterling
  { label: "currency. gel", value: "GEL" }, // Georgian Lari
  { label: "currency.ghs", value: "GHS" }, // Ghanaian Cedi
  { label: "currency.gip", value: "GIP" }, // Gibraltar Pound
  { label: "currency.gmd", value: "GMD" }, // Gambian Dalasi
  { label: "currency.gnf", value: "GNF" }, // Guinean Franc
  { label: "currency.gtq", value: "GTQ" }, // Guatemalan Quetzal
  { label: "currency.gyd", value: "GYD" }, // Guyanaese Dollar
  { label: "currency.hkd", value: "HKD" }, // Hong Kong Dollar
  { label: "currency. hnl", value: "HNL" }, // Honduran Lempira
  { label: "currency.hrk", value: "HRK" }, // Croatian Kuna
  { label: "currency.htg", value: "HTG" }, // Haitian Gourde
  { label: "currency.huf", value: "HUF" }, // Hungarian Forint
  { label: "currency.idr", value: "IDR" }, // Indonesian Rupiah
  { label: "currency.ils", value: "ILS" }, // Israeli New Sheqel
  { label: "currency.inr", value: "INR" }, // Indian Rupee
  { label: "currency.iqd", value: "IQD" }, // Iraqi Dinar
  { label: "currency.irr", value: "IRR" }, // Iranian Rial
  { label: "currency. isk", value: "ISK" }, // Icelandic Króna
  { label: "currency.jmd", value: "JMD" }, // Jamaican Dollar
  { label: "currency.jod", value: "JOD" }, // Jordanian Dinar
  { label: "currency. jpy", value: "JPY" }, // Japanese Yen
  { label: "currency.kes", value: "KES" }, // Kenyan Shilling
  { label: "currency.kgs", value: "KGS" }, // Kyrgystani Som
  { label: "currency.khr", value: "KHR" }, // Cambodian Riel
  { label: "currency. kmf", value: "KMF" }, // Comorian Franc
  { label: "currency.kpw", value: "KPW" }, // North Korean Won
  { label: "currency.krw", value: "KRW" }, // South Korean Won
  { label: "currency.kwd", value: "KWD" }, // Kuwaiti Dinar
  { label: "currency.kyd", value: "KYD" }, // Cayman Islands Dollar
  { label: "currency.kzt", value: "KZT" }, // Kazakhstani Tenge
  { label: "currency.lak", value: "LAK" }, // Laotian Kip
  { label: "currency.lbp", value: "LBP" }, // Lebanese Pound
  { label: "currency.lkr", value: "LKR" }, // Sri Lankan Rupee
  { label: "currency.lrd", value: "LRD" }, // Liberian Dollar
  { label: "currency.lsl", value: "LSL" }, // Lesotho Loti
  { label: "currency.lyd", value: "LYD" }, // Libyan Dinar
  { label: "currency.mad", value: "MAD" }, // Moroccan Dirham
  { label: "currency.mdl", value: "MDL" }, // Moldovan Leu
  { label: "currency. mga", value: "MGA" }, // Malagasy Ariary
  { label: "currency. mkd", value: "MKD" }, // Macedonian Denar
  { label: "currency.mmk", value: "MMK" }, // Myanma Kyat
  { label: "currency.mnt", value: "MNT" }, // Mongolian Tugrik
  { label: "currency.mop", value: "MOP" }, // Macanese Pataca
  { label: "currency.mru", value: "MRU" }, // Mauritanian Ouguiya
  { label: "currency.mur", value: "MUR" }, // Mauritian Rupee
  { label: "currency.mvr", value: "MVR" }, // Maldivian Rufiyaa
  { label: "currency.mwk", value: "MWK" }, // Malawian Kwacha
  { label: "currency. mxn", value: "MXN" }, // Mexican Peso
  { label: "currency. myr", value: "MYR" }, // Malaysian Ringgit
  { label: "currency.mzn", value: "MZN" }, // Mozambican Metical
  { label: "currency.nad", value: "NAD" }, // Namibian Dollar
  { label: "currency.ngn", value: "NGN" }, // Nigerian Naira
  { label: "currency.nio", value: "NIO" }, // Nicaraguan Córdoba
  { label: "currency.nok", value: "NOK" }, // Norwegian Krone
  { label: "currency.npr", value: "NPR" }, // Nepalese Rupee
  { label: "currency.nzd", value: "NZD" }, // New Zealand Dollar
  { label: "currency.omr", value: "OMR" }, // Omani Rial
  { label: "currency.pab", value: "PAB" }, // Panamanian Balboa
  { label: "currency.pen", value: "PEN" }, // Peruvian Nuevo Sol
  { label: "currency. pgk", value: "PGK" }, // Papua New Guinean Kina
  { label: "currency.php", value: "PHP" }, // Philippine Peso
  { label: "currency.pkr", value: "PKR" }, // Pakistani Rupee
  { label: "currency.pln", value: "PLN" }, // Polish Zloty
  { label: "currency.pyg", value: "PYG" }, // Paraguayan Guarani
  { label: "currency. qar", value: "QAR" }, // Qatari Rial
  { label: "currency.ron", value: "RON" }, // Romanian Leu
  { label: "currency.rsd", value: "RSD" }, // Serbian Dinar
  { label: "currency.rub", value: "RUB" }, // Russian Ruble
  { label: "currency.rwf", value: "RWF" }, // Rwandan Franc
  { label: "currency.sar", value: "SAR" }, // Saudi Riyal
  { label: "currency.sbd", value: "SBD" }, // Solomon Islands Dollar
  { label: "currency.scr", value: "SCR" }, // Seychellois Rupee
  { label: "currency.sdg", value: "SDG" }, // Sudanese Pound
  { label: "currency.sek", value: "SEK" }, // Swedish Krona
  { label: "currency.sgd", value: "SGD" }, // Singapore Dollar
  { label: "currency. shp", value: "SHP" }, // Saint Helena Pound
  { label: "currency.sll", value: "SLL" }, // Sierra Leonean Leone
  { label: "currency. sos", value: "SOS" }, // Somali Shilling
  { label: "currency.srd", value: "SRD" }, // Surinamese Dollar
  { label: "currency.ssp", value: "SSP" }, // South Sudanese Pound
  { label: "currency.std", value: "STD" }, // São Tomé and Príncipe Dobra
  { label: "currency.syp", value: "SYP" }, // Syrian Pound
  { label: "currency.szl", value: "SZL" }, // Swazi Lilangeni
  { label: "currency.thb", value: "THB" }, // Thai Baht
  { label: "currency.tjs", value: "TJS" }, // Tajikistani Somoni
  { label: "currency.tmt", value: "TMT" }, // Turkmenistani Manat
  { label: "currency.tnd", value: "TND" }, // Tunisian Dinar
  { label: "currency.top", value: "TOP" }, // Tongan Paʻanga
  { label: "currency. try", value: "TRY" }, // Turkish Lira
  { label: "currency.ttd", value: "TTD" }, // Trinidad and Tobago Dollar
  { label: "currency. twd", value: "TWD" }, // New Taiwan Dollar
  { label: "currency.tzs", value: "TZS" }, // Tanzanian Shilling
  { label: "currency.uah", value: "UAH" }, // Ukrainian Hryvnia
  { label: "currency.ugx", value: "UGX" }, // Ugandan Shilling
  { label: "currency.usd", value: "USD" }, // United States Dollar
  { label: "currency.uyu", value: "UYU" }, // Uruguayan Peso
  { label: "currency.uzs", value: "UZS" }, // Uzbekistan Som
  { label: "currency. ves", value: "VES" }, // Venezuelan Bolívar
  { label: "currency.vnd", value: "VND" }, // Vietnamese Dong
  { label: "currency.vuv", value: "VUV" }, // Vanuatu Vatu
  { label: "currency.wst", value: "WST" }, // Samoan Tala
  { label: "currency.xaf", value: "XAF" }, // CFA Franc BEAC
  { label: "currency.xcd", value: "XCD" }, // East Caribbean Dollar
  { label: "currency.xof", value: "XOF" }, // CFA Franc BCEAO
  { label: "currency.xpf", value: "XPF" }, // CFP Franc
  { label: "currency. yer", value: "YER" }, // Yemeni Rial
  { label: "currency.zar", value: "ZAR" }, // South African Rand
  { label: "currency.zmw", value: "ZMW" }, // Zambian Kwacha
  { label: "currency.zwl", value: "ZWL" }, // Zimbabwean Dollar
];

export const stepFields: Record<number, (keyof TutorSignupFormType)[]> = {
  1: [
    "username",
    "email",
    "dob",
    "gender",
    "phoneData",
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
  teaching_mode: "",
  password: "",
  confirm_password: "",
  currency: {
    label: "currency.usd",
    value: "USD",
  },
};
