"use client";

import { ColumnDef, ColumnMeta } from "@tanstack/react-table";
import { cn } from "@/lib/utils";
import { Button } from "@heroui/react";
import { Invoice } from "./invoice-columns";

interface CustomColumnMeta<TData, TValue> extends ColumnMeta<TData, TValue> {
  headerClassName?: string;
}

export type UsersItem = {
  fullname: string;
  country: string;
  state?: string;
  status: string;
  email?: string;
  mobile?: string;

  // fullName: string;
  // email: string;
  // emergencyContacts?: {FullName: string, PhoneNumber: string}[];
  // medicalConditions: [];
  // phoneNumber: string;
};

export type TransactionItem = {
  createdat: string;
  amount: string;
  fullname: string;
  // location: string;
  hospitalname: string;
  // description: string;
  status: string;
};

export type ReceiptsItem = {
  createdat: string;
  amount: string;
  fullname: string;
  // location: string;
  hospitalname: string;
  // description: string;
  status: string;
};

export type PatientsItem = {
  fullname?: string;
  primarydiagnosis: string;
  // hospitalname: string;
  medicalnumber?: string;
  createdat: string;
  status: string;
  action: string;
  hospital?: {
    name: string;
    email: string;
  }
};

export type InvoiceItem = {
  id?: string;
  description?: string;
  quantity: string;
  amount: string;
  item?: string;
};

export const PatientsColumns = (
  handleViewPatient: (fullname: PatientsItem) => void
): ColumnDef<PatientsItem>[] => [
  // {
  //   accessorKey: "medicalnumber",
  //   header: "Patient's ID",
  //   meta: {
  //     headerClassName: "bg-[#513A85] text-white",
  //   } as CustomColumnMeta<PatientsItem, unknown>,
  // },
  {
    accessorKey: "fullname",
    header: "Patient's Name",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<PatientsItem, unknown>,
  },

  {
    accessorKey: "createdat",
    header: "Date",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<PatientsItem, unknown>,
  },
  // {
  //   accessorKey: "hospitalname",
  //   header: "Hospital Name",
  //   meta: {
  //     headerClassName: "bg-[#513A85] text-white",
  //   } as CustomColumnMeta<PatientsItem, unknown>,
  // },
  {
    accessorKey: "primarydiagnosis",
    header: "Diagnosis",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<PatientsItem, unknown>,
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
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<PatientsItem, unknown>,
  },
  {
    accessorKey: "action",
    header: "Action",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<UsersItem, unknown>,
    cell: ({ row }) => {
      const name = row.original;

      return (
        <div className="flex gap-2">
          <Button
            variant="solid"
            size="md"
            onPress={() => handleViewPatient(name)}
            className={cn("bg-[#7C61B8] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            View Profile
          </Button>
        </div>
      );
    },
  },
];

export const InvoiceColumns // handleRemove: (name: HospitalItem) => void,
// handleContact: (name: HospitalItem) => void
: ColumnDef<InvoiceItem>[] = [
  {
    accessorKey: "item",
    header: "Item",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<InvoiceItem, unknown>,
  },
  {
    accessorKey: "description",
    header: "Description",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<InvoiceItem, unknown>,
  },
  {
    accessorKey: "quantity",
    header: "Quantity",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<InvoiceItem, unknown>,
  },

  {
    accessorKey: "amount",
    header: "Amount",
    meta: {
      headerClassName: "bg-[#513A85] text-white",
    } as CustomColumnMeta<InvoiceItem, unknown>,
  },
];

export const UserColumns = (
  handleViewCarer: (name: UsersItem) => void
): ColumnDef<UsersItem>[] => [
  {
    accessorKey: "fullname",
    header: "Name",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<UsersItem, unknown>,
  },
  // {
  //   accessorKey: "country",
  //   header: "Location",
  //   meta: {
  //     headerClassName: "bg-white text-black",
  //   } as CustomColumnMeta<UsersItem, unknown>,
  // },
  // {
  //   accessorKey: "state",
  //   header: "State",
  //   meta: {
  //     headerClassName: "bg-white text-black",
  //   } as CustomColumnMeta<UsersItem, unknown>,
  // },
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
    } as CustomColumnMeta<UsersItem, unknown>,
  },
  {
    accessorKey: "email",
    header: "Email",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<UsersItem, unknown>,
  },
  {
    accessorKey: "mobile",
    header: "Phone Number",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<UsersItem, unknown>,
  },
  {
    accessorKey: "action",
    header: "Action",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<UsersItem, unknown>,
    cell: ({ row }) => {
      const name = row.original;

      return (
        <div className="flex gap-2">
          <Button
            variant="solid"
            size="md"
            onPress={() => handleViewCarer(name)}
            className={cn("bg-[#7C61B8] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            View Profile
          </Button>
        </div>
      );
    },
  },
];

export const TransactionColumns = (
  handleViewInvoice: (sender: TransactionItem) => void
): ColumnDef<TransactionItem>[] => [
  {
    accessorKey: "createdat",
    header: "Date",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<TransactionItem, unknown>,
  },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<TransactionItem, unknown>,
  },
  {
    accessorKey: "fullname",
    header: "Sender",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<TransactionItem, unknown>,
  },

  {
    accessorKey: "hospitalname",
    header: "Recipient",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<TransactionItem, unknown>,
  },
  // {
  //   accessorKey: "description",
  //   header: "Description",
  //   meta: {
  //     headerClassName: "bg-white text-black",
  //   } as CustomColumnMeta<TransactionItem, unknown>,
  // },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      const displayStatus =
        status === "0" || status === "" || status === null
          ? "pending"
          : "successful";

      const styles = {
        successful: {
          bg: "bg-[#E1F8EE]",
          text: "text-[#13953E]",
        },
        pending: {
          bg: "bg-[#FAFBD2]",
          text: "text-[#F9AA3B]",
        },
        default: {
          bg: "bg-gray-100",
          text: "text-gray-600",
        },
      };

      const current =
        styles[displayStatus as "successful" | "pending"] || styles.default;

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
    } as CustomColumnMeta<TransactionItem, unknown>,
  },

  {
    accessorKey: "action",
    header: "Action",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<TransactionItem, unknown>,
    cell: ({ row }) => {
      const sender = row.original;

      return (
        <div className="flex gap-2">
          <Button
            variant="solid"
            size="md"
            onPress={() => handleViewInvoice(sender)}
            className={cn("bg-[#7C61B8] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            View Invoice
          </Button>
        </div>
      );
    },
  },
];

export const ReceiptsColumns = (
  handleViewReceipt: (fullname: ReceiptsItem) => void
): ColumnDef<ReceiptsItem>[] => [
  {
    accessorKey: "createdat",
    header: "Date",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<ReceiptsItem, unknown>,
  },
  {
    accessorKey: "fullname",
    header: "Sender",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<ReceiptsItem, unknown>,
  },

  {
    accessorKey: "hospitalname",
    header: "Recipient",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<ReceiptsItem, unknown>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      const displayStatus =
        status === "0" || status === "" || status === null
          ? "pending"
          : "successful";

      const styles = {
        successful: {
          bg: "bg-[#E1F8EE]",
          text: "text-[#13953E]",
        },
        pending: {
          bg: "bg-[#FAFBD2]",
          text: "text-[#F9AA3B]",
        },
        default: {
          bg: "bg-gray-100",
          text: "text-gray-600",
        },
      };

      const current =
        styles[displayStatus as "successful" | "pending"] || styles.default;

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
    } as CustomColumnMeta<ReceiptsItem, unknown>,
  },

  {
    accessorKey: "action",
    header: "Action",
    meta: {
      headerClassName: "bg-white text-black",
    } as CustomColumnMeta<ReceiptsItem, unknown>,
    cell: ({ row }) => {
      const fullname = row.original;

      return (
        <div className="flex gap-2">
          <Button
            variant="solid"
            size="md"
            onPress={() => handleViewReceipt(fullname)}
            className={cn("bg-[#7C61B8] text-white", "hover:bg-[#008753]")}
            radius="sm"
          >
            View Invoice
          </Button>
        </div>
      );
    },
  },
];
