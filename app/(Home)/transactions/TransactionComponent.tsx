"use client";
import React, { useState } from "react";
import TransactionCard from "./TransactionCard";
import {
  TransactionColumns,
  TransactionItem,
} from "@/components/table/users-column";
import { Card, CardBody } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import TransactionModal from "./TransactionModal";
import AppModal from "@/components/AppModal";
import { useTransactions } from "@/hooks/transaction";

const topRowStatsClassNames =
  "w-full h-[140px] rounded-[10px] relative overflow-hidden";

export default function TransactionComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TransactionItem | null>(
    null
  );

  const { transactions, isPending } = useTransactions();
  // useEffect(() => {
  //   console.log("Transactions from React Query:", transactions);
  // }, [transactions]);

  const { activeCount, inactiveCount } = React.useMemo(() => {
    const active =
      transactions?.filter((c: TransactionItem) => c.status === "1").length ||
      0;
    const inactive =
      transactions?.filter(
        (c: TransactionItem) =>
          c.status === "0" || c.status === "" || c.status === null
      ).length || 0;
    return { activeCount: active, inactiveCount: inactive };
  }, [transactions]);

  function handleViewInvoice(sender: TransactionItem) {
    setSelectedItem(sender);
    console.log(sender);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  const dashboardData = [
    {
      title: "Total number of transactions",
      value: transactions?.length ?? 0,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#36C77E]",
    },
    {
      title: "Successful transactions",
      value: activeCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#7C61B8]",
    },
    {
      title: "Pending transactions",
      value: inactiveCount,
      bgColor: "bg-[#FBF9FC]",
      color: "text-[#F9AA3B]",
    },
  ];

  return (
    <div className="space-y-5 pt-5">
      <h1 className="text-3xl font-medium">Transactions</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 gap-x-20">
        {dashboardData.map((item) => (
          <TransactionCard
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
            {/* <CardHeader className="p-5 justify-between font-medium text-black text-xl">
            <span>Vendor List</span> <span>{VendorData.length}</span>{" "}
          </CardHeader> */}
            <CardBody className="">
              {isPending ? (
                <p className="text-center">Fetching...</p>
              ) : (
                <AppTable
                  columns={TransactionColumns(handleViewInvoice)}
                  data={transactions ?? []}
                />
              )}
            </CardBody>
          </Card>
        </div>

        {/* {isModalOpen && ( */}
          <AppModal isOpen={isModalOpen} onClose={handleCloseModal} size="2xl">
            <TransactionModal invoice={selectedItem} />
          </AppModal>
        {/* )} */}
      </div>
    </div>
  );
}