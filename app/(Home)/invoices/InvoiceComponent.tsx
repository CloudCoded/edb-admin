"use client";
import React, { useState } from "react";
import { ReceiptsColumns, ReceiptsItem } from "@/components/table/users-column";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import InvoiceModal from "./InvoiceModal";
import AppModal from "@/components/AppModal";
import { useInvoices } from "@/hooks/invoice";

export default function InvoiceComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ReceiptsItem | null>(null);
  const { invoices, isPending } = useInvoices();
  console.log("invoices", invoices);

  function handleViewReceipt(fullname: ReceiptsItem) {
    setSelectedItem(fullname);
    console.log(fullname);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">Invoices</h1>

      <div className="flex flex-col gap-5 pt-10">
        <div>
          <Card>
            <CardBody className="">
              {isPending ? (
                <p className="text-center">Fetching...</p>
              ) : (
                <AppTable
                  columns={ReceiptsColumns(handleViewReceipt)}
                  data={invoices ?? []}
                />
              )}
            </CardBody>
          </Card>
        </div>

        {isModalOpen && (
          <AppModal isOpen={isModalOpen} onClose={handleCloseModal} size="2xl">
            <InvoiceModal invoice={selectedItem} />
          </AppModal>
        )}
      </div>
    </div>
  );
}