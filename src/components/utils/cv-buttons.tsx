"use client";

import {
  useParams, usePathname, useRouter,
} from "next/navigation";
import {
  useEffect, useState,
} from "react";
import {
  useTranslation,
} from "react-i18next";

import CvDownloadButton from "@/components/utils/cv-download-button";
import {
  ROUTE,
} from "@/constants/route";
import {
  localizePath,
} from "@/utils/locale";

export const CvButtons = () => {
  const {
    t,
  } = useTranslation();

  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [
    isAtBottom, setIsAtBottom,
  ] = useState(false);

  const locale = params.locale as string;
  const pathWithoutLocale = locale ? pathname.replace(`/${locale}`, "") || "/" : pathname;

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const fromBottomOffset = 25;
        const isAtBottom = windowHeight + scrollTop >= documentHeight - fromBottomOffset;
        setIsAtBottom(isAtBottom);
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    handleScroll();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const getNextRoute = () => {
    if (pathWithoutLocale === ROUTE.HOME) {
      return {
        route: ROUTE.ABOUT,
        label: t("navigation.about"),
      };
    }
    if (pathWithoutLocale === ROUTE.ABOUT) {
      return {
        route: ROUTE.EXPERIENCES,
        label: t("navigation.experiences"),
      };
    }
    if (pathWithoutLocale === ROUTE.EXPERIENCES) {
      return {
        route: ROUTE.SKILLS(),
        label: t("navigation.skills"),
      };
    }
    if (pathWithoutLocale.startsWith("/skills")) {
      return {
        route: ROUTE.CONTACT,
        label: t("navigation.contact"),
      };
    }
    return null;
  };

  const getPreviousRoute = () => {
    if (pathWithoutLocale === ROUTE.ABOUT) {
      return {
        route: ROUTE.HOME,
        label: t("navigation.home"),
      };
    }
    if (pathWithoutLocale === ROUTE.EXPERIENCES) {
      return {
        route: ROUTE.ABOUT,
        label: t("navigation.about"),
      };
    }
    if (pathWithoutLocale.startsWith("/skills")) {
      return {
        route: ROUTE.EXPERIENCES,
        label: t("navigation.experiences"),
      };
    }
    if (pathWithoutLocale === ROUTE.CONTACT) {
      return {
        route: ROUTE.SKILLS(),
        label: t("navigation.skills"),
      };
    }
    return null;
  };

  const nextRoute = getNextRoute();
  const previousRoute = getPreviousRoute();

  if (!nextRoute && !previousRoute) {
    return null;
  }

  const handleNextClick = () => {
    if (nextRoute) {
      router.push(localizePath(locale, nextRoute.route));
    }
  };
  const handlePreviousClick = () => {
    if (previousRoute) {
      router.push(localizePath(locale, previousRoute.route));
    }
  };

  return (
    <div
      className={`intersect:motion-delay-[1500ms] intersect:motion-preset-bounce fixed right-4 z-50 flex gap-2 transition-all duration-300 ease-in-out ${
        isAtBottom ? "bottom-24 md:bottom-16" : "bottom-4"
      }`}
    >
      {previousRoute && (
      <button
        onClick={handlePreviousClick}
        className="btn btn-secondary shadow-lg rounded-lg flex items-center gap-2 w-14 transition-transform duration-200 hover:scale-105"
      >
        <span
          className="icon-[tabler--arrow-left] size-6"
        />
      </button>
      )}

      <CvDownloadButton />

      {nextRoute && (
        <button
          onClick={handleNextClick}
          className="btn btn-primary shadow-lg rounded-lg flex items-center gap-2 transition-transform duration-200 hover:scale-105"
        >
          {nextRoute.label}
          <span
            className="icon-[tabler--arrow-right] size-6"
          />
        </button>
      )}
    </div>
  );
};

export default CvButtons;
