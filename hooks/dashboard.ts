import DashboardService from "@/services/api/dashboard/dashboard.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const useUsers = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["users"],
    queryFn: () => DashboardService.getUsers(),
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

export const useUsersCount = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["users-count"],
    queryFn: () => DashboardService.getUsersCount(),
  });

  const users_count = data?.data?.data || 0;
  console.log("users_count", users_count);
  return {
    isPending,
    error,
    isError,
    isSuccess,
    users_count,
  };
};

export const useCarersCount = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["carers-count"],
    queryFn: () => DashboardService.getCarersCount(),
  });

  const carers_count = data?.data.data || 0;
  // console.log("res", res);
  return {
    isPending,
    error,
    isError,
    isSuccess,
    carers_count,
  };
};

export const useHospitalCount = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["hospital-count"],
    queryFn: () => DashboardService.getHospitalsCount(),
  });

  const hospital_count = data?.data.data || 0;
  // console.log("res", res);
  return {
    isPending,
    error,
    isError,
    isSuccess,
    hospital_count,
  };
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const {
    isPending,
    mutate: userMutate,
    error,
    isError,
    isSuccess,
    data,
  } = useMutation({
    mutationFn: (payload: { id: string }) => DashboardService.deleteUser(payload),
    mutationKey: ["delete-user"],
    onSuccess(data: AxiosResponse) {
      console.log("User deleted:", data.data.data);
      // Optionally refetch carers list here
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error: any) => {
      console.error("Delete error:", error?.response?.data || error);
    },
  });

  return {
    isPending,
    userMutate,
    error,
    isError,
    isSuccess,
    data,
  };
};