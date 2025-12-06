import axiosClient from "./axiosClient";

const usersApi = {
  getAll: () => axiosClient.get("/users"),
  getById: (id) => axiosClient.get(`/users/${id}`),
  // Sign up (create user)
  create: (data) => axiosClient.post("/users", data),
  // Sign in
  signin: (data) => axiosClient.post("/users/signin", data),
  // Protected operations (require JWT)
  update: (id, data) => axiosClient.put(`/users/${id}`, data),
  remove: (id) => axiosClient.delete(`/users/${id}`)
};

export default usersApi;
