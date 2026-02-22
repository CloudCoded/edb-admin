import api from "@/services/BaseUrl";

const getUsers = () => {
  return api.get("/users");
};

const getUsersCount = () => {
  return api.get("/users/count");
};

const getCarersCount = () => {
  return api.get("/carers/count");
};

const getHospitalsCount = () => {
  return api.get("/hospitals/count");
};

const deleteUser = (data: { id: string }) => {
  return api.delete("/users", {
    data: { id: data.id },
  });
};

const DashboardService = {
  getUsers,
  getUsersCount,
  getCarersCount,
  getHospitalsCount,
  deleteUser
};

export default DashboardService;