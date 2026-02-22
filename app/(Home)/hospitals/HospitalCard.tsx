import { Card, CardBody } from "@heroui/react";
import React from "react";
import { cn } from "@heroui/theme";

const HospitalCard = ({
  icon,
  title,
  value,
  bgColor,
  topRowStatsClassNames,
  url,
  color,
  isActive,
  onClick,
}: {
  icon?: string | React.ReactNode;
  title: string;
  value: React.ReactNode;
  bgColor: string;
  topRowStatsClassNames: string;
  url?: string;
  color: string;
  isActive?: boolean;
  onClick?: (e: React.MouseEvent<Element>) => void;
}) => (
  <Card
    isPressable
    onClick={onClick}
    // as={Link}
    // href={url}
    key={`top-stat-${title}`}
    className={cn(
      "group transition duration-300 ease-in-out",
      bgColor,
      topRowStatsClassNames,
      isActive ? "bg-[#7C61B8] text-white" : bgColor
    )}
  >
    <CardBody
      className={cn(
        "p-0 h-full flex flex-col items-center justify-center text-center transition duration-300 ease-in-out group-hover:bg-[#7C61B8] group-hover:text-white",
        isActive
          ? "text-white"
          : "group-hover:bg-[#7C61B8] group-hover:text-white"
      )}
    >
      {/* Value */}
      <div
        className={cn(
          isActive ? "text-3xl group-hover:text-white" : color,
          "group-hover:text-white"
        )}
      >
        {value}
      </div>
      {/* Title */}
      <div
        className={cn(
          "mt-1 text-sm font-medium",
          isActive ? "text-white" : color,
          "group-hover:text-white"
        )}
      >
        {title}
      </div>{" "}
    </CardBody>
  </Card>
);

export default HospitalCard;
