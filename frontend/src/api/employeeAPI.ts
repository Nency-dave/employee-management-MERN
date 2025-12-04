import axiosInstance from "./api";

export const getEmployees = async () => {
  return axiosInstance.get("/employees");
};

export const addEmployee = async (data: any) => {
  return axiosInstance.post("/employees", data);
};

export const updateEmployee = async (id: string, data: any) => {
  return axiosInstance.put(`/employees/${id}`, data);
};

export const deleteEmployee = async (id: string) => {
  return axiosInstance.delete(`/employees/${id}`);
};
