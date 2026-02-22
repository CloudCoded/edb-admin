import { Card, CardBody } from "@heroui/card";
import React from "react";
import { cn } from "@heroui/theme";
import type { MouseEvent } from "react";

const Tab = ({
  icon,
  title,
  value,
  bgColor,
  topRowStatsClassNames,
  color,
  isActive,
  onClick,
}: {
  icon?: string | React.ReactNode;
  title: string;
  value?: React.ReactNode;
  bgColor: string;
  topRowStatsClassNames: string;
  color: string;
  isActive?: boolean;
  onClick?: (e: MouseEvent<Element>) => void;
}) => (
  <Card
    isPressable
    onClick={onClick}
    key={`top-stat-${title}`}
    className={cn(
      "group transition duration-300 ease-in-out",
      topRowStatsClassNames,
      isActive ? "bg-[#7C61B8] text-white" : bgColor
    )}
  >
    <CardBody
      className={cn(
        "p-0 h-full flex flex-col items-center justify-center text-center transition duration-300 ease-in-out",
        isActive
          ? "text-white"
          : "group-hover:bg-[#7C61B8] group-hover:text-white"
      )}
    >
      {/* Icon */}
      <div className={cn(isActive ? "text-white" : color)}>{icon}</div>

      {/* Title */}
      <div
        className={cn(
          "mt-1 text-sm font-medium",
          isActive ? "text-white" : color
        )}
      >
        {title}
      </div>
    </CardBody>
  </Card>
);

export default Tab;
