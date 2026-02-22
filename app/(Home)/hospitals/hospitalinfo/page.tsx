"use client";
import React, { useEffect, useState } from "react";
import Tab from "./Tab";
import { ReceiptsColumns, ReceiptsItem } from "@/components/table/users-column";
import { PatientsColumns, PatientsItem } from "@/components/table/users-column";
import {
  TransactionColumns,
  TransactionItem,
} from "@/components/table/users-column";
import { cn } from "@/lib/utils";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import { RiUserReceived2Fill } from "react-icons/ri";
import { FaHospitalUser } from "react-icons/fa";
import { GrTransaction } from "react-icons/gr";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import AppModal from "@/components/AppModal";
import {
  useHospitalPatients,
  useHospitalTransactions,
  useHospitalInvoices,
  useUpdateHospital,
  useDeleteHospital,
} from "@/hooks/hospital";
import HospitalPatients from "./HospitalPatients";
import HospitalTransactions from "./HospitalTransactions";
import HospitalInvoices from "./HospitalInvoices";
import { Button } from "@heroui/react";
import { addToast } from "@heroui/react";

const topRowStatsClassNames =
  "w-full h-[140px] rounded-[10px] relative overflow-hidden";

export default function HospitalPage() {
  const [selectedItem, setSelectedItem] = useState<PatientsItem | null>(null);
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionItem | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<ReceiptsItem | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTransactionOpen, setIsTransactionOpen] = useState(false);
  const [isModalInvoice, setIsModalInvoice] = useState(false);
  const [activeTab, setActiveTab] = useState("patients");
  const hospital = useSelector((state: RootState) => state.hospital.selected);
  console.log("hospital", hospital)
  const { res: hospitalPatients, isPending: isFetching } = useHospitalPatients(
    hospital?.id
  );
  const { response: hospitalTransactions, isPending: isTransactionLoading } =
    useHospitalTransactions(hospital?.id);
  const { response: hospitalInvoices, isPending: isInvoiceLoading } =
    useHospitalInvoices(hospital?.id);
  const { updateMutate, isPending: isUpdating } = useUpdateHospital();
  const { hospitalMutate, isPending: isDeleting } = useDeleteHospital();

  function handleUpdateHospital() {
    updateMutate(
      {
        id: hospital?.id ?? "",
        data: {
          status: hospital?.status === "0" ? "1" : "0",
        },
      },
      {
        onSuccess: (res: any) => {
          addToast({
            title: "Hospital Updated",
            description:
              res?.data?.message ||
              "The hospital's status was updated successfully.",
            color: "success",
          });
        },
        onError: (err: any) => {
          addToast({
            title: "Update Failed",
            description:
              err?.response?.data?.message ||
              "Failed to update hospital details.",
            color: "danger",
          });
        },
      }
    );
  }

  function handleDeleteHospital() {
    if (hospital?.id) {
      hospitalMutate(
        { id: hospital.id },
        {
          onSuccess: (res: any) => {
            addToast({
              title: "Hospital Deleted",
              description:
                res?.data?.message || "The hospital was deleted successfully.",
              color: "success",
            });
          },
          onError: (err: any) => {
            addToast({
              title: "Delete Failed",
              description:
                err?.response?.data?.message ||
                "Failed to delete hospital. Please try again.",
              color: "danger",
            });
          },
        }
      );
    }
  }

  function handleViewPatient(fullname: PatientsItem) {
    setSelectedItem(fullname);
    console.log(fullname);
    setIsModalOpen(true);
  }

  function handleViewInvoice(sender: TransactionItem) {
    setSelectedTransaction(sender);
    console.log(sender);
    setIsTransactionOpen(true);
  }

  function handleViewReceipt(fullname: ReceiptsItem) {
    setSelectedInvoice(fullname);
    console.log(fullname);
    setIsModalInvoice(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  function handleCloseTransaction() {
    setIsTransactionOpen(false);
  }

  function handleCloseInvoice() {
    setIsModalInvoice(false);
  }

  const dashboardData = [
    {
      key: "patients",
      title: "View Hospital Patients",
      //   value: response?.length ?? 0,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#36C77E]",
      icon: <FaHospitalUser size={25} />,
    },
    {
      key: "transactions",
      title: "View Hospital Transactions",
      //   value: activeCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#b709er]",
      icon: <RiUserReceived2Fill size={25} />,
    },
    {
      key: "invoices",
      title: "View Hospital Invoices",
      //   value: inactiveCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#F9AA3B]",
      icon: <GrTransaction size={25} />,
    },
  ];

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">{hospital?.name}</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20">
        {/* <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20"> */}
        {dashboardData.map((item) => (
          <div key={item.key} onClick={() => setActiveTab(item.key)}>
            <Tab
              title={item.title}
              icon={item.icon}
              color={item.color}
              topRowStatsClassNames={topRowStatsClassNames}
              bgColor={item.bgColor}
              isActive={activeTab === item.key}
              onClick={() => setActiveTab(item.key)}
            />
          </div>
        ))}
        {/* </div> */}
      </div>

      <div className="flex flex-col gap-5 pt-10">
        <div className="flex justify-end items-center gap-5">
          <Button
            variant="solid"
            size="md"
            disabled={isUpdating}
            type="submit"
            isLoading={isUpdating}
            onPress={handleUpdateHospital}
            className={cn("bg-[#7C61B8] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            {isUpdating ? "Updating..." : "Update Hospital's Status"}
          </Button>
          <Button
            variant="solid"
            size="md"
            disabled={isDeleting}
            type="submit"
            isLoading={isDeleting}
            onPress={handleDeleteHospital}
            className={cn("bg-[#b70] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            {isDeleting ? "Deleting..." : "Delete Hospital"}
          </Button>
        </div>
        <div>
          <Card>
            <CardBody>
              {activeTab === "patients" &&
                (isFetching ? (
                  <p className="text-center">Fetching patients...</p>
                ) : (
                  <AppTable
                    columns={PatientsColumns(handleViewPatient)}
                    data={hospitalPatients ?? []}
                  />
                ))}

              {activeTab === "transactions" &&
                (isTransactionLoading ? (
                  <p className="text-center">Fetching transactions...</p>
                ) : (
                  <AppTable
                    columns={TransactionColumns(handleViewInvoice)}
                    data={hospitalTransactions ?? []}
                  />
                ))}

              {activeTab === "invoices" &&
                (isInvoiceLoading ? (
                  <p className="text-center">Fetching invoices...</p>
                ) : (
                  <AppTable
                    columns={ReceiptsColumns(handleViewReceipt)}
                    data={hospitalInvoices ?? []}
                  />
                ))}
            </CardBody>
          </Card>
        </div>

        {isModalOpen && selectedItem && (
          <HospitalPatients
            patient={selectedItem}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
        {isTransactionOpen && selectedTransaction && (
          <AppModal
            isOpen={isTransactionOpen}
            onClose={handleCloseTransaction}
            size="2xl"
          >
            <HospitalTransactions invoice={selectedTransaction} />
          </AppModal>
        )}

        {isModalInvoice && selectedInvoice && (
          <AppModal
            isOpen={isModalInvoice}
            onClose={handleCloseInvoice}
            size="2xl"
          >
            <HospitalInvoices invoice={selectedInvoice} />
          </AppModal>
        )}
      </div>
    </div>
  );
}
