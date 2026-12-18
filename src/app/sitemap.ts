import {
  type MetadataRoute,
} from "next";

import {
  SITE_URL,
} from "@/constants";
import {
  LOCALES,
} from "@/constants/locales";
import {
  ROUTE,
} from "@/constants/route";
import {
  localizePath,
} from "@/utils/locale";
import {
  getLanguageLinks,
} from "@/utils/metadata";

const INDEXABLE_ROUTES = [
  ROUTE.HOME,
  ROUTE.CONTACT,
  ROUTE.REFERENCES,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    INDEXABLE_ROUTES.map((path) => ({
      url: `${SITE_URL}${localizePath(locale, path)}`,
      alternates: {
        languages: getLanguageLinks(path),
      },
    })),
  );
}
