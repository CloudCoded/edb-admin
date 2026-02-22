import HospitalService from "@/services/api/hospital/hospital.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const useHospitals = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["hospitals"],
    queryFn: () => HospitalService.getHospitals(),
  });

  const response = data?.data.data;
  console.log("resHos", response);
  return {
    isPending,
    error,
    isError,
    isSuccess,
    response,
  };
};

export const useDeleteHospital = () => {
  const {
    isPending,
    mutate: hospitalMutate,
    error,
    isError,
    isSuccess,
    data,
  } = useMutation({
    mutationFn: (payload: { id: string }) =>
      HospitalService.deleteHospital(payload),
    mutationKey: ["delete-hospital"],
    onSuccess(data: AxiosResponse) {
      console.log("Hospital deleted:", data.data.data);
      // Optionally refetch carers list here
    },
    onError: (error: any) => {
      console.error("Delete error:", error?.response?.data || error);
    },
  });

  return {
    isPending,
    hospitalMutate,
    error,
    isError,
    isSuccess,
    data,
  };
};

export const useUpdateHospital = () => {
  const {
    isPending,
    mutate: updateMutate,
    error,
    isError,
    isSuccess,
    data,
  } = useMutation({
    mutationFn: (payload: {
      id: string;
      data: {
        hospitalname?: string;
        state?: string;
        status?: string;
        address?: string;
        country?: string;
        email?: string;
        mobile?: string;
      };
    }) => HospitalService.updateHospital(payload.id, payload.data),
    mutationKey: ["update-hospital"],
    onSuccess(data: AxiosResponse) {
      console.log("Hospital updated:", data.data.data);
    },
    onError: (error: any) => {
      console.error("Update error:", error?.response?.data || error);
    },
  });

  return {
    isPending,
    updateMutate,
    error,
    isError,
    isSuccess,
    data,
  };
};

export const useHospitalPatients = (hospitalid: string | undefined) => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["hospital-patients", hospitalid],
    queryFn: () => HospitalService.getHospitalPatients({ hospitalid }), // id comes from hook argument
    enabled: !!hospitalid, // only run when id exists
  });

  const res = data?.data?.data;
  // console.log("resHos", response);

  return {
    isPending,
    error,
    isError,
    isSuccess,
    res,
  };
};

export const useHospitalTransactions = (hospitalid: string | undefined) => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["hospital-transactions", hospitalid],
    queryFn: () => HospitalService.getHospitalTransactions({ hospitalid }), // id comes from hook argument
    enabled: !!hospitalid, // only run when id exists
  });

  return {
    response: data?.data.data,
    isPending,
  };

  // return {
  //   isPending,
  //   error,
  //   isError,
  //   isSuccess,
  //   response,
  // };
};

export const useHospitalInvoices = (hospitalid: string | undefined) => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["hospital-invoices", hospitalid],
    queryFn: () => HospitalService.getHospitalInvoices({ hospitalid }), // id comes from hook argument
    enabled: !!hospitalid, // only run when id exists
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

export const useDeletePatient = () => {
  const queryClient = useQueryClient();
  const {
    isPending,
    mutate: patientMutate,
    error,
    isError,
    isSuccess,
    data,
  } = useMutation({
    mutationFn: (payload: { id: string }) => HospitalService.deletePatient(payload),
    mutationKey: ["delete-patient"],
    onSuccess(data: AxiosResponse) {
      console.log("Patient deleted:", data.data.data);
      // Optionally refetch carers list here
      ["patients", "hospital-patients"].forEach((key) => {
        queryClient.invalidateQueries({ queryKey: [key] });
      });
    },
    onError: (error: any) => {
      console.error("Delete error:", error?.response?.data || error);
    },
  });

  return {
    isPending,
    patientMutate,
    error,
    isError,
    isSuccess,
    data,
  };
};

