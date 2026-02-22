import api from "@/services/BaseUrl";

const getHospitals = () => {
  return api.get("/hospitals");
};

const deleteHospital = (data: { id: string }) => {
  return api.delete(`/hospitals`, {
    data: { id: data.id },
  });
};

const updateHospital = (
  id: string,
  data: {
    hospitalname?: string;
    state?: string;
    status?: string;
    address?: string;
    country?: string;
    email?: string;
    mobile?: string;
  }
) => {
  return api.patch(`/hospitals/${id}`, data);
};

const getHospitalPatients = (params: { hospitalid: string | undefined }) => {
  return api.get(`/patients`, {
    params,
  });
};

const getHospitalTransactions = (params: {
  hospitalid: string | undefined;
}) => {
  return api.get("/transactions", {
    params,
  });
};

const getHospitalInvoices = (params: { hospitalid: string | undefined }) => {
  return api.get("/invoices", {
    params,
  });
};

const deletePatient = (data: { id: string }) => {
  return api.delete("/patients", {
    data: { id: data.id },
  });
};

const HospitalService = {
getHospitals,
deleteHospital,
updateHospital,
getHospitalPatients,
getHospitalTransactions,
getHospitalInvoices,
deletePatient
};

export default HospitalService;