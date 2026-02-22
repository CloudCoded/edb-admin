import { Card, CardBody } from "@heroui/react";
import React from "react";
import { cn } from "@heroui/theme";

const TransactionCard = ({
  icon,
  title,
  value,
  bgColor,
  topRowStatsClassNames,
  url,
  color,
}: {
  icon?: string | React.ReactNode;
  title: string;
  value: React.ReactNode;
  bgColor: string;
  topRowStatsClassNames: string;
  url?: string;
  color: string;
}) => (
  <Card
    isPressable
    key={`top-stat-${title}`}
    className={cn(
      "group transition duration-300 ease-in-out",
      bgColor,
      topRowStatsClassNames
    )}
  >
    <CardBody className="p-0 h-full flex flex-col items-center justify-center text-center transition duration-300 ease-in-out group-hover:bg-[#7C61B8] group-hover:text-white">
      {/* Value */}
      <div className={cn("text-3xl group-hover:text-white", color)}>
        {value}
      </div>

      {/* Title */}
      <div className="mt-1 text-sm font-medium">{title}</div>
    </CardBody>
  </Card>
);

export default TransactionCard;