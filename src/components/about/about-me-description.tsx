"use client";

import {
  last,
} from "lodash-es";
import {
  Trans,
} from "react-i18next";

import {
  EXPERIENCES,
} from "@/constants/cv";

const AboutMeDescription = () => {
  const startYear = last(EXPERIENCES)!.startDate.year();

  return (
    <Trans
      i18nKey="about.description"
      values={{
        startYear,
      }}
      components={{
        tech: <span
          className="font-semibold text-primary"
              />,
        greenTech: <span
          className="font-semibold text-primary [html[data-theme=light]_&]:text-green-800"
                   />,
      }}
    />
  );
};

export default AboutMeDescription;
