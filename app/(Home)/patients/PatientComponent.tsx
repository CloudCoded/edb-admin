"use client";
import React, { useState } from "react";
import PatientsCard from "./PatientsCard";
import { PatientsColumns, PatientsItem } from "@/components/table/users-column";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import PatientModal from "./PatientModal";
import { usePatients } from "@/hooks/patient";

const topRowStatsClassNames =
  "w-full h-[140px] rounded-[10px] relative overflow-hidden";

export default function PatientComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PatientsItem | null>(null);
  const { patients, isPending } = usePatients();
  console.log("resPA", patients);

  function handleViewPatient(fullname: PatientsItem) {
    setSelectedItem(fullname);
    console.log(fullname);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  const dashboardData = [
    {
      title: "Total number of patients",
      value: patients?.length ?? 0,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#36C77E]",
    },
  ];

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">Patients</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20">
        {dashboardData.map((item) => (
          <PatientsCard
            key={item.title}
            title={item.title}
            value={item.value}
            // icon={item.icon}
            color={item.color}
            topRowStatsClassNames={topRowStatsClassNames}
            bgColor={item.bgColor}
          />
        ))}
      </div>

      <div className="flex flex-col gap-5 pt-10">
        <div>
          <Card>
            <CardBody className="">
              {isPending ? (
                <p className="text-center">Fetching...</p>
              ) : (
                <AppTable
                  columns={PatientsColumns(handleViewPatient)}
                  data={patients ?? []}
                />
              )}
            </CardBody>
          </Card>
        </div>

        {isModalOpen && selectedItem && (
          <PatientModal
            patient={selectedItem}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
}
