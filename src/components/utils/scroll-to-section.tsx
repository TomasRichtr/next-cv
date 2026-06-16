"use client";

import {
  compact, isEmpty, last, startsWith,
} from "lodash-es";
import {
  usePathname,
} from "next/navigation";
import {
  useEffect,
} from "react";

import {
  Sections,
} from "@/constants/cv";

const ScrollToSection = () => {
  const pathName = usePathname();

  useEffect(() => {
    const scrollToSection = () => {
      requestAnimationFrame(() => {
        if (pathName === "/") {
          const section = document.querySelector(`#${Sections.Home}`);

          section?.scrollIntoView();
          return;
        }

        let id;
        if (startsWith(pathName, `/${Sections.Skills}/`)) {
          id = Sections.Skills;
        } else {
          const pathParts = compact(pathName.split("/"));
          if (!isEmpty(pathParts)) {
            id = last(pathParts);
          }
        }

        if (id) {
          const section = document.querySelector(`#${id}`);
          section?.scrollIntoView({
            behavior: "smooth",
          });
        }
      });
    };

    scrollToSection();
  }, [pathName]);

  return null;
};

export default ScrollToSection;
