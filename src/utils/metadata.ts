import {
  type Metadata,
} from "next";

import {
  SITE_URL,
} from "@/constants";
import {
  LOCALES,
} from "@/constants/locales";
import initTranslations from "@/locales/i18n";
import i18nConfig from "@/locales/i18n.config";
import {
  AsyncParams,
} from "@/types";
import {
  localizePath,
} from "@/utils/locale";

export const NOINDEX: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export const getLanguageLinks = (path: string) =>
  Object.fromEntries(
    [
      ...LOCALES,
      "x-default",
    ].map((locale) => [
      locale,
      new URL(localizePath(locale === "x-default" ? i18nConfig.defaultLocale : locale, path), SITE_URL).href,
    ]),
  );

export const getPageMetadata = async (
  params: AsyncParams["params"],
  path: string,
  translationKey?: string,
): Promise<Metadata> => {
  const {
    locale,
  } = await params;
  const {
    t,
  } = await initTranslations(locale);

  return {
    ...(translationKey && {
      title: t(`metadata.${translationKey}.title`),
      description: t(`metadata.${translationKey}.description`),
    }),
    alternates: {
      canonical: localizePath(locale, path),
      languages: getLanguageLinks(path),
    },
  };
};
