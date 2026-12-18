import i18nConfig from "@/locales/i18n.config";

export const localizePath = (locale: string | undefined, path: string) => {
  if (!locale || locale === i18nConfig.defaultLocale) {
    return path;
  }

  return `/${locale}${path === "/" ? "" : path}`;
};
