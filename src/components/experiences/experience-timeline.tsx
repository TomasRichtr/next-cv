import React from "react";

import ExperienceItem from "@/components/experiences/experience-item";
import TimelineBadge from "@/components/experiences/timeline-badge";
import Card from "@/components/utils/card";
import {
  EXPERIENCES,
} from "@/constants/cv";
import {
  Translate,
} from "@/types";

interface ExperienceTimelineProps {
  t: Translate;
}

const ExperienceTimeline = ({
  t,
}: ExperienceTimelineProps) => {
  return (
    <Card
      className="w-full max-w-full! p-8"
    >
      <ul
        className="timeline timeline-snap-icon timeline-compact timeline-vertical w-full"
      >
        {EXPERIENCES.map((experience, index) => (
          <React.Fragment
            key={index}
          >
            <li>
              <div
                className="timeline-middle"
              >
                <TimelineBadge />
              </div>
              <ExperienceItem
                experience={experience}
                t={t}
                index={index}
              />
              {index < EXPERIENCES.length - 1 && (
                <hr
                  className="bg-primary"
                />
              )}
            </li>
          </React.Fragment>
        ))}
      </ul>
    </Card>
  );
};

export default ExperienceTimeline;
