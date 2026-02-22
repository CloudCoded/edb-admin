import PatientService from "@/services/api/patient/patient.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios"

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
    mutationFn: (payload: { id: string }) => PatientService.deletePatient(payload),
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

export const usePatients = () => {
  const { isPending, error, isError, isSuccess, data } = useQuery({
    queryKey: ["patients"],
    queryFn: () => PatientService.getPatients(),
  });

  const patients = data?.data.data;
  return {
    isPending,
    error,
    isError,
    isSuccess,
    patients,
  };
};