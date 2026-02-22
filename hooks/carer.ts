import CarerService from "@/services/api/carer/carer.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios"

export const useDeleteCarer = () => {
  const queryClient = useQueryClient();
  const {
    isPending,
    mutate: carerMutate,
    error,
    isError,
    isSuccess,
    data,
  } = useMutation({
    mutationFn: (payload: { id: string }) => CarerService.deleteCarer(payload),
    mutationKey: ["delete-carer"],
    onSuccess(data: AxiosResponse) {
      console.log("Carer deleted:", data.data.data);
      // Optionally refetch carers list here
      queryClient.invalidateQueries({ queryKey: ["carers"] });
    },
    onError: (error: any) => {
      console.error("Delete error:", error?.response?.data || error);
    },
  });

  return {
    isPending,
    carerMutate,
    error,
    isError,
    isSuccess,
    data,
  };
};

export const useCoCarers = (userid: string | undefined) => {

  const {
     isPending,
    error,
    isError,
    isSuccess,
    data,
  } = useQuery({
    queryKey: ["co-carers", userid],
    queryFn : () => CarerService.getCoCarers({ userid }),
    enabled: !!userid,
  })

  const res = data?.data?.data ?? []

  return {
    isPending,
    error,
    isError,
    isSuccess,
    res,
  };
}

export const useCarers = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["carers"],
    queryFn: () => CarerService.getCarers(),
  });

  const res = data?.data.data;
  console.log("res", res);
  return {
    isPending,
    error,
    isError,
    isSuccess,
    res,
  };
};