import api from "@/services/BaseUrl";    

const getAppointments = () => {
    return api.get("/appointments");
}

const AppointmentService = {
    getAppointments
}

export default AppointmentService