"use client";
import React, { useState } from "react";
import HospitalCard from "./HospitalCard";
import { HospitalColumns, HospitalItem } from "@/components/table/hospitals";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import { useHospitals } from "@/hooks/hospital";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setHospital } from "@/store/hospitalSlice";

const topRowStatsClassNames =
  "w-full h-[140px] rounded-[10px] relative overflow-hidden";

export default function HospitalComponent() {
  const { response, isPending } = useHospitals();
  const [activeTab, setActiveTab] = useState("total");
  const router = useRouter();
  const dispatch = useDispatch();

  const { activeHospitals, inactiveHospitals } = React.useMemo(() => {
    const active =
      response?.filter((c: HospitalItem) => c.status === "1") || [];
    const inactive =
      response?.filter(
        (c: HospitalItem) =>
          c.status === "0" || c.status === "" || c.status === null
      ) || [];
    return { activeHospitals: active, inactiveHospitals: inactive };
  }, [response]);

  const activeCount = activeHospitals.length;
  const inactiveCount = inactiveHospitals.length;

  function goToHospital(name: HospitalItem) {
    dispatch(setHospital(name)); // Save in Redux
    router.push(`/hospitals/hospitalinfo`);
  }

  const dashboardData = [
    {
      key: "total",
      title: "Total number",
      value: response?.length ?? 0,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#36C77E]",
    },
    {
      key: "active",
      title: "Active Hospitals",
      value: activeCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#7C61B8]",
    },
    {
      key: "inactive",
      title: "Dormant Hospitals",
      value: inactiveCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#F9AA3B]",
    },
  ];

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">Hospitals</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20">
        {dashboardData.map((item) => (
          <HospitalCard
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
                    columns={HospitalColumns(goToHospital)}
                    data={response ?? []}
                  />
                ))}

              {activeTab === "active" &&
                (isPending ? (
                  <p className="text-center">Fetching...</p>
                ) : (
                  <AppTable
                    columns={HospitalColumns(goToHospital)}
                    data={activeHospitals ?? []}
                  />
                ))}

              {activeTab === "inactive" &&
                (isPending ? (
                  <p className="text-center">Fetching...</p>
                ) : (
                  <AppTable
                    columns={HospitalColumns(goToHospital)}
                    data={inactiveHospitals ?? []}
                  />
                ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
