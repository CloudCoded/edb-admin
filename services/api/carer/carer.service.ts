import api from "@/services/BaseUrl";

const deleteCarer = (data: { id: string }) => {
  return api.delete("/carers", {
    data: { id: data.id },
  });
};

const getCarers = () => {
  return api.get("/carers");
};

const getCoCarers = (params: { userid: string | undefined }) => {
  return api.get(`/carers`, {
    params,
  });
};

const CarerService = {
  deleteCarer,
  getCarers,
  getCoCarers
};

export default CarerService;