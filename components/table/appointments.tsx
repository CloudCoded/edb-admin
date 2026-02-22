"use client";

import { cn } from "@/lib/utils";
import { Button } from "@heroui/react";
import { ColumnDef, ColumnMeta } from "@tanstack/react-table";

interface CustomColumnMeta<TData, TValue> extends ColumnMeta<TData, TValue> {
  headerClassName?: string;
}

export type AppointmentItem = {
  id?: string;
  fullname: string;
  address: string;
  createdat: string;
  email?: string;
  mobile?: string;
  status?: string;
  appointmentdatetime: string;
  title: string;
  hospitalemail: string;
  hospitalname: string;
  hospitalmobile: string;
  specialistfullname: string;
  specialistemail: string;
  specialistmobile: string;
};

export const AppointmentColumns=(handleViewAppointment: (fullname: AppointmentItem) => void) :
ColumnDef<AppointmentItem>[] => [
  {
    accessorKey: "appointmentdatetime",
    header: "Date",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<AppointmentItem, unknown>,
  },
  {
    accessorKey: "title",
    header: "Reason",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<AppointmentItem, unknown>,
  },
  {
    accessorKey: "fullname",
    header: "Hospital Name",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<AppointmentItem, unknown>,
  },

  {
    accessorKey: "mobile",
    header: "Phone Number",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<AppointmentItem, unknown>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original?.status;

      // Convert raw value to either "active" or "inactive"
      const displayStatus =
        status === "0" || status === "" || status === null
          ? "inactive"
          : "active";

      const styles = {
        active: {
          bg: "bg-[#E1F8EE]",
          text: "text-[#13953E]",
        },
        inactive: {
          bg: "bg-[#FAFBD2]",
          text: "text-[#F9AA3B]",
        },
        default: {
          bg: "bg-gray-100",
          text: "text-gray-600",
        },
      };

      const current =
        styles[displayStatus as "active" | "inactive"] || styles.default;

      return (
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${current.bg} ${current.text}`}
        >
          {displayStatus}
        </span>
      );
    },
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<AppointmentItem, unknown>,
  },
    {
      accessorKey: "action",
      header: "Action",
      meta: {
        headerClassName: "bg-white text-black",
      } as CustomColumnMeta<AppointmentItem, unknown>,
      cell: ({ row }) => {
        const name = row.original;

        return (
          <div className="flex gap-2">
            <Button
              variant="solid"
              size="md"
              onPress={() => handleViewAppointment(name)}
              className={cn("bg-[#7C61B8] text-white", "hover:bg-[#008753]")}
              radius="sm"
            >
              View Details
            </Button>
          </div>
        );
      },
    },
];
