import api from "@/services/BaseUrl";

const deletePatient = (data: { id: string }) => {
  return api.delete("/patients", {
    data: { id: data.id },
  });
};

const getPatients = () => {
  return api.get("/patients");
};

const PatientService = {
  deletePatient,
  getPatients
};

export default PatientService;