import dayjs, {
  Dayjs,
} from "dayjs";

import {
  Experience,
} from "@/constants/cv";
import {
  Translate,
} from "@/types";

interface TimelineDateHeaderProps {
  experience: Experience;
  t: Translate;
}

const TimelineDateHeader = ({
  experience: {
    startDate, endDate,
  },
  t,
}: TimelineDateHeaderProps) => {
  const formatDate = (date: Dayjs) => t("experiences.date", {
    date: date.toDate(),
  });
  const start = formatDate(startDate);
  const end = endDate ? formatDate(endDate) : t("experiences.present");

  const months = (endDate ?? dayjs()).diff(startDate, "month");
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const duration = [
    years > 0 && t("experiences.years", {
      count: years,
    }),
    (remainingMonths > 0 || years === 0) && t("experiences.months", {
      count: remainingMonths,
    }),
  ].filter(Boolean).join(" ");

  return (
    <span
      className="text-sm text-base-content/70"
    >
      {`${start} - ${end} (${duration})`}
    </span>
  );
};

export default TimelineDateHeader;
