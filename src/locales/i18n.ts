import dayjs from "dayjs";
import "dayjs/locale/cs";
import {
  createInstance, type Resource,
} from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import {
  values,
} from "lodash-es";

import {
  NAMESPACE,
} from "@/constants/locales";

import i18nConfig from "./i18n.config";

const DEFAULT_NAMESPACES = values(NAMESPACE);

interface TranslationResult {
  i18n: ReturnType<typeof createInstance>;
  resources: Resource;
  t: ReturnType<typeof createInstance>["t"];
}

const translationsCache = new Map<string, TranslationResult>();

const initTranslations = async (
  locale: string,
  namespaces: string[] = DEFAULT_NAMESPACES,
  i18nInstance?: ReturnType<typeof createInstance>,
  resource?: Resource,
): Promise<TranslationResult> => {
  const canCache = !i18nInstance && !resource && namespaces === DEFAULT_NAMESPACES;

  if (canCache) {
    const cached = translationsCache.get(locale);
    if (cached) {
      dayjs.locale(locale);
      return cached;
    }
  }

  const instance = i18nInstance || createInstance();

  if (!resource) {
    instance.use(resourcesToBackend(
      (lang: string, namespace: string) => {
        return import(`./${lang}/${namespace}.json`);
      },
    ));
  }

  await instance.init({
    lng: locale,
    resources: resource,
    fallbackLng: i18nConfig.defaultLocale,
    supportedLngs: i18nConfig.locales,
    defaultNS: namespaces[0],
    fallbackNS: namespaces[0],
    ns: namespaces,
    preload: resource ? [] : [locale],
    partialBundledLanguages: true,
  });

  dayjs.locale(locale);

  const result: TranslationResult = {
    i18n: instance,
    resources: instance.services.resourceStore.data,
    t: instance.t,
  };

  if (canCache) {
    translationsCache.set(locale, result);
  }

  return result;
};

export default initTranslations;
