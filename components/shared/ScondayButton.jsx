import React from "react";
import Link from "next/link";

const radiusMap = {
  none: "rounded-none",
  sm: "rounded-small",
  md: "rounded-medium",
  lg: "rounded-large",
  full: "rounded-full",
};

const ScondayButton = ({ title, radius = "sm", style = "", link = "/", ariaLabel }) => {
  const radiusClass = radiusMap[radius] || "rounded-md";

  return (
    <Link
      href={link}
      aria-label={ariaLabel || title}
      className={`inline-flex items-center justify-center ${radiusClass} ${style} shadow-lg font-medium text-sm md:text-lg px-10 py-3 mb-2 transition-opacity hover:opacity-90`}
    >
      {title}
    </Link>
  );
};

export default ScondayButton;
