import AppointmentService from "@/services/api/appointments/appointments.service";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const useGetAppointments = () => {
    const { isPending, error, isError, isSuccess, data } = useQuery({
        queryKey: ["appointments"],
        queryFn: () => AppointmentService.getAppointments(),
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
}