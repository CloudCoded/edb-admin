"use client";
import React, { useState } from "react";
import DashboardCard from "./DashboardCard";
import navigationRoutes from "@/utils/navigationRoutes";
import { RiHospitalFill } from "react-icons/ri";
import { SignupsColumns, SignupsItem } from "@/components/table/vendor-column";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import { FaUser } from "react-icons/fa6";
import UserModal from "./UserModal";
import {
  useUsers,
  useUsersCount,
  useCarersCount,
  useHospitalCount,
} from "@/hooks/dashboard";

const topRowStatsClassNames =
  "w-full h-[140px] rounded-[10px] relative overflow-hidden";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<SignupsItem | null>(null);
  const { res, isPending } = useUsers();
  const { carers_count } = useCarersCount();
  const { users_count } = useUsersCount();
  const { hospital_count } = useHospitalCount();
  // console.log("resDashboard", res);

//  const sortedData = res?.sort((a: any, b: any) => {
//   return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
// });



  function handleViewCarer(fullname: SignupsItem) {
    setSelectedItem(fullname);
    console.log(fullname);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  const dashboardData = [
    {
      title: "Number of Hospitals registered",
      value:
        hospital_count?.toString() === "0" ? "0" : hospital_count?.toString(),
      icon: <RiHospitalFill color="#fff" size={20} />,
      bgColor: "bg-[linear-gradient(to_bottom,#FCF9FE,#E0BCEC)]",
      iconColor: "bg-[#2E2249]",
      url: navigationRoutes.hospitals,
    },
    {
      title: "Number of Carers registered",
      value: carers_count?.toString() === "0" ? "0" : carers_count?.toString(),
      icon: <FaUser color="#fff" size={20} />,
      bgColor: "bg-[linear-gradient(to_bottom,#F9FEFC,#7FE7B3)]",
      iconColor: "bg-[#228252]",
      url: navigationRoutes.users,
    },
    {
      title: "Total number of active users",
      value: users_count?.toString() === "0" ? "0" : users_count?.toString(),
      icon: <FaUser color="#fff" size={20} />,
      bgColor: "bg-[linear-gradient(to_bottom,#FCF9FE,#ACCBED)]",
      iconColor: "bg-[#2A3F66]",
      url: "",
    },
  ];

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium ">Dashboard</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20">
        {dashboardData.map((item) => (
          <DashboardCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            iconColor={item.iconColor}
            topRowStatsClassNames={topRowStatsClassNames}
            bgColor={item.bgColor}
            url={item?.url}
          />
        ))}
      </div>

      <div className="flex flex-col gap-5 pt-10">
        <div className="flex justify-between w-full">
          <h1 className="font-medium text-black text-[20px]">Recent Signups</h1>

          <div></div>
        </div>

        <div>
          <Card>
            {/* <CardHeader className="p-5 justify-between font-medium text-black text-xl">
            <span>Vendor List</span> <span>{VendorData.length}</span>{" "}
          </CardHeader> */}
            <CardBody className="">
              {isPending ? (
                <p className="text-center">Loading...</p>
              ) : (
                <AppTable
                  columns={SignupsColumns(handleViewCarer)}
                  data={res ?? []}
                />
              )}
            </CardBody>
          </Card>
        </div>

        <UserModal
          user={selectedItem}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  );
}
