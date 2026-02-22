import InvoiceService from "@/services/api/invoice/invoice.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const useInvoice = (invoiceid: string) => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["get-transaction", invoiceid],
    queryFn: () => InvoiceService.getInvoice(invoiceid), // id comes from hook argument
    enabled: !!invoiceid, // only run when id exists
  });

  const response = data?.data?.data;
  // console.log("resHos", response);

  return {
    isPending,
    error,
    isError,
    isSuccess,
    response,
  };
};

export const useInvoices = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["invoices"],
    queryFn: () => InvoiceService.getInvoices(),
  });

  const invoices = data?.data.data;
  return {
    isPending,
    error,
    isError,
    isSuccess,
    invoices,
  };
};