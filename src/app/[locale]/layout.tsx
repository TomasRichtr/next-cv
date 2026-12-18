import "../globals.css";
import {
  Analytics,
} from "@vercel/analytics/next";
import {
  SpeedInsights,
} from "@vercel/speed-insights/next";
import {
  type Metadata,
} from "next";
import {
  Ubuntu,
} from "next/font/google";
import {
  cookies,
} from "next/headers";
import React, {
  ReactNode, cache,
} from "react";

import MainFooter from "@/components/footer/main-footer";
import HeaderDrawer from "@/components/header/header-drawer";
import MainHeader from "@/components/header/main-header";
import FlyonuiScript from "@/components/providers/flyonui-script";
import ReduxProvider from "@/components/providers/redux-provider";
import TranslationProvider from "@/components/providers/translation-provider";
import CookieConsent from "@/components/utils/cookie-consent";
import {
  APP_NAME, NAME, SITE_URL,
} from "@/constants";
import {
  verifyAuthSession,
} from "@/db/auth";
import initTranslations from "@/locales/i18n";
import {
  AsyncParams,
} from "@/types";
import {
  Theme, ThemeMode,
} from "@/types/theme";

const font = Ubuntu({
  weight: "500",
  subsets: [
    "latin",
    "latin-ext",
  ],
  display: "swap",
});

const OPEN_GRAPH_LOCALES: Record<string, string> = {
  en: "en_US",
  cs: "cs_CZ",
};

export const generateMetadata = async ({
  params,
}: AsyncParams): Promise<Metadata> => {
  const {
    locale,
  } = await params;

  const {
    t,
  } = await initTranslations(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("metadata.home.title"),
      template: `%s | ${NAME}`,
    },
    description: t("metadata.home.description"),
    icons: {
      icon: [
        {
          url: "/favicon.ico",
          sizes: "any",
        },
        {
          url: "/icon-192.png",
          type: "image/png",
          sizes: "192x192",
        },
      ],
      apple: [
        {
          url: "/apple-icon.png",
          sizes: "180x180",
        },
      ],
    },
    openGraph: {
      type: "website",
      siteName: NAME,
      locale: OPEN_GRAPH_LOCALES[locale],
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: t("metadata.home.title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
};

const getInitialTheme = cache(async () => {
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get(`${APP_NAME}:theme`)?.value;
  const manualThemeCookie = cookieStore.get(`${APP_NAME}:manualTheme`)?.value;

  let currentTheme = ThemeMode.Auto;
  let manualTheme = Theme.Light;

  try {
    if (themeCookie) {
      currentTheme = JSON.parse(themeCookie);
    }
    if (manualThemeCookie) {
      manualTheme = JSON.parse(manualThemeCookie);
    }
  } catch (error) {
    console.error("Error parsing theme cookies:", error);
  }

  if (currentTheme === ThemeMode.Manual) {
    return manualTheme;
  }

  return null;
});

const getCachedAuthSession = cache(async () => {
  return verifyAuthSession();
});

const RootLayout = async ({
  children, params,
}: {children: ReactNode} & AsyncParams) => {
  const {
    locale,
  } = await params;

  const {
    resources, t,
  } = await initTranslations(locale);

  const {
    user,
  } = await getCachedAuthSession();

  const initialTheme = await getInitialTheme();

  return (
    <html
      lang={locale}
      data-theme={initialTheme}
    >
      <body
        className={`${font.className} font-sans`}
      >
        <Analytics />
        <SpeedInsights />
        <FlyonuiScript />
        <ReduxProvider>
          <CookieConsent />
          <TranslationProvider
            locale={locale}
            resources={resources}
          >
            <HeaderDrawer
              t={t}
              userId={user?.id}
            />
            <div>
              <MainHeader
                t={t}
                userId={user?.id}
              />
              <main
                className="relative overflow-x-hidden"
              >
                {children}
              </main>
              <MainFooter
                t={t}
              />
            </div>
          </TranslationProvider>
        </ReduxProvider>
      </body>
    </html>
  );
};

export default RootLayout;
