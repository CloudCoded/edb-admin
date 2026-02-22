import TransactionService from "@/services/api/transaction/transaction.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const useTransactions = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => TransactionService.getTransactions(),
  });

  const transactions = data?.data.data;
  return {
    isPending,
    error,
    isError,
    isSuccess,
    transactions,
  };
};