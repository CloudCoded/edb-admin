"use client";

import React, { useState } from "react";
import {
  AppointmentItem,
  AppointmentColumns,
} from "@/components/table/appointments";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import { useGetAppointments } from "@/hooks/appointments";
import AppointmentModal from "./AppointmentModal";

function AppointmentsComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AppointmentItem | null>(
    null
  );
  const { res, isPending } = useGetAppointments();

  function handleViewAppointment(fullname: AppointmentItem) {
    setSelectedItem(fullname);
    console.log(fullname);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">Appointments</h1>

      <div className="flex flex-col gap-5 pt-10">
        <div>
          <Card>
            <CardBody className="">
              {isPending ? (
                <p className="text-center">Fetching...</p>
              ) : (
                <AppTable columns={AppointmentColumns(handleViewAppointment)} data={res ?? []} />
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {isModalOpen && selectedItem && (
        <AppointmentModal
          appointment={selectedItem}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default AppointmentsComponent;
