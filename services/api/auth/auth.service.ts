import api from "@/services/BaseUrl";

const signInUser = (data: { name: string; password: string }) => {
  return api.post("/auth/signin", {
    email: data.name,
    password: data.password,
  });
};

const AuthService = {
  signInUser,
};

export default AuthService;