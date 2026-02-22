"use client";
import React, { useState } from "react";
import UsersCard from "./UsersCard";
import { UserColumns, UsersItem } from "@/components/table/users-column";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import CarerModal from "./CarerModal";
import { useCarers } from "@/hooks/carer";

const topRowStatsClassNames =
  "w-full h-[140px] rounded-[10px] relative overflow-hidden";

export default function UsersComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<UsersItem | null>(null);
  const [activeTab, setActiveTab] = useState("total");
  const { res, isPending } = useCarers();

  const { activeCarers, inactiveCarers } = React.useMemo(() => {
    const active = res?.filter((c: UsersItem) => c.status === "1") || [];
    const inactive =
      res?.filter(
        (c: UsersItem) =>
          c.status === "0" || c.status === "" || c.status === null
      ) || [];
    return { activeCarers: active, inactiveCarers: inactive };
  }, [res]);

  const activeCount = activeCarers.length;
  const inactiveCount = inactiveCarers.length;

  function handleViewCarer(fullname: UsersItem) {
    setSelectedItem(fullname);
    console.log(fullname);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  const dashboardData = [
    {
      key: "total",
      title: "Total number",
      value: res?.length ?? 0,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#36C77E]",
    },
    {
      key: "active",
      title: "Active Carers",
      value: activeCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#7C61B8]",
    },
    {
      key: "inactive",
      title: "Dormant accounts",
      value: inactiveCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#F9AA3B]",
    },
  ];

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">Carers</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20">
        {dashboardData.map((item) => (
          <UsersCard
            key={item.title}
            title={item.title}
            value={item.value}
            color={item.color}
            topRowStatsClassNames={topRowStatsClassNames}
            bgColor={item.bgColor}
            isActive={activeTab === item.key}
            onClick={() => setActiveTab(item.key)}
          />
        ))}
      </div>

      <div className="flex flex-col gap-5 pt-10">
        <div>
          <Card>
            <CardBody className="">
              {activeTab === "total" &&
                (isPending ? (
                  <p className="text-center">Fetching...</p>
                ) : (
                  <AppTable
                    columns={UserColumns(handleViewCarer)}
                    data={res ?? []}
                  />
                ))}

              {activeTab === "active" &&
                (isPending ? (
                  <p className="text-center">Fetching...</p>
                ) : (
                  <AppTable
                    columns={UserColumns(handleViewCarer)}
                    data={activeCarers ?? []}
                  />
                ))}

              {activeTab === "inactive" &&
                (isPending ? (
                  <p className="text-center">Fetching...</p>
                ) : (
                  <AppTable
                    columns={UserColumns(handleViewCarer)}
                    data={inactiveCarers ?? []}
                  />
                ))}
            </CardBody>
          </Card>
        </div>

        {isModalOpen && selectedItem && (
          <CarerModal
            carer={selectedItem}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
}
