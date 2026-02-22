import { Card, CardBody } from "@heroui/card";
import React from "react";
import { cn } from "@heroui/theme";

import Image from "next/image";
import Link from "next/link";

const DashboardCard = ({
  icon,
  title,
  value,
  bgColor,
  iconColor,
  topRowStatsClassNames,
  url,
}: {
  icon: string | React.ReactNode;
  title: string;
  value: React.ReactNode;
  bgColor: string;
  iconColor: string;
  topRowStatsClassNames: string;
  url?: string;
}) => (

  <Card
    isPressable
    as={Link}
    href={url}
    key={`top-stat-${title}`}
    className={cn(
      " p-4 relative overflow-hidden text-white",
      bgColor,
      topRowStatsClassNames
    )}
  >
    <CardBody className="p-0 h-full">
      {/* Icon */}
      <div
        className={cn(
          "w-10 h-10 rounded-full overflow-hidden border border-solid border-[#b703031a] flex items-center justify-center",
          iconColor
        )}
      >
        {/* <Icon icon={icon} className={cn(" w-6 h-6 text-2xl", iconColor)} /> */}
        {icon}
      </div>

      {/* Value */}
      <div className="mt-4 text-3xl text-black">{value}</div>

      {/* Title */}
      <div className="mt-1 text-sm font-medium text-[#000000]">{title}</div>

      {/* Faint background logo (optional) */}
      <div className="absolute right-0 bottom-0 opacity-50">
        <Image
          width={100}
          height={100}
          className=" bottom-0 left-0 w-50 h-50"
          alt="Background pattern"
          src="/logo admin.png"
        />
      </div>
    </CardBody>
  </Card>
);

export default DashboardCard;