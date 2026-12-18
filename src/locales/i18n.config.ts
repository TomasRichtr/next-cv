import {
  LOCALES,
} from "@/constants/locales";

const i18nConfig = {
  locales: LOCALES,
  defaultLocale: LOCALES[0],
  prefixDefault: false,
  localeDetector: false as const,
};

export default i18nConfig;
