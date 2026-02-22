"use client";

import { ColumnDef, ColumnMeta } from "@tanstack/react-table";
import { cn } from "@/lib/utils";
import { Button } from "@heroui/react";

interface CustomColumnMeta<TData, TValue> extends ColumnMeta<TData, TValue> {
  headerClassName?: string;
}

export type VendorItem = {
  id?: number;
  name: string;
  product_type: string;
  stock_update: string;
  email: string;
  contact_name: string;
  phone: string;
  address: string;
};

export type RequestItem = {
  date?: string;
  ip_address: string;
  situation: string;
  location: string;
  request: string;
  contact_name: string;
};

export type SignupsItem = {
  id?: string;
  lastlogin?: string;
  country: string;
  fullname: string;
  status: string;
  email: string;
  mobile?: string;
  accounttype?: string;
};

export const VendorColumns: ColumnDef<VendorItem>[] = [
  {
    accessorKey: "id",
    header: "S/N",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
  {
    accessorKey: "product_type",
    header: "Type",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
  {
    accessorKey: "name",
    header: "Name",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
  {
    accessorKey: "stock_update",
    header: "Stock Update",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
  {
    accessorKey: "email",
    header: "Email",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
    cell: ({ getValue }) => {
      const email = getValue() as string;
      return (
        <a href={`mailto:${email}`} className="text-blue-500 hover:underline">
          {email}
        </a>
      );
    },
  },
  {
    accessorKey: "contact_name",
    header: "Contact Name",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
  {
    accessorKey: "phone",
    header: "Phone No.",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
  {
    accessorKey: "address",
    header: "Address",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<VendorItem, unknown>,
  },
];

export const RequestColumns: ColumnDef<RequestItem>[] = [
  {
    accessorKey: "date",
    header: "Date",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<RequestItem, unknown>,
  },
  {
    accessorKey: "contact_name",
    header: "Name",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<RequestItem, unknown>,
  },
  {
    accessorKey: "ip_address",
    header: "IP address",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<RequestItem, unknown>,
  },
  {
    accessorKey: "situation",
    header: "Situation",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<RequestItem, unknown>,
  },
  {
    accessorKey: "location",
    header: "Location",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<RequestItem, unknown>,
  },
  {
    accessorKey: "request",
    header: "Request",
    meta: {
      headerClassName: "bg-lite-primary text-white",
    } as CustomColumnMeta<RequestItem, unknown>,
  },
];

export const SignupsColumns = (
  handleViewCarer: (name: SignupsItem) => void
): ColumnDef<SignupsItem>[] => [
  // {
  //   accessorKey: "id",
  //   header: "ID",
  //   meta: {
  //     headerClassName: "bg-white",
  //   } as CustomColumnMeta<SignupsItem, unknown>,
  // },
  {
    accessorKey: "fullname",
    header: "Full Name",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "email",
    header: "Email",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "accounttype",
    header: "User",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "mobile",
    header: "Mobile",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "country",
    header: "Country",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "state",
    header: "State",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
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
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "lastlogin",
    header: "Last Login",
    meta: {
      headerClassName: "bg-white",
    } as CustomColumnMeta<SignupsItem, unknown>,
  },
  {
    accessorKey: "action",
    header: "Action", // Changed header from "View Message" to "Details"
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<SignupsItem, unknown>,
    cell: ({ row }) => {
      const name = row.original;

      return (
        <div className="flex gap-2">
          <Button
            variant="solid"
            size="md"
            onPress={() => handleViewCarer(name)}
            className={cn("bg-[#513A85] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            View Profile
          </Button>
        </div>
      );
    },
  },
];
