import { axiosInstance } from "../../../../config/axiosInstance";

export const createDepartmentApi = async (data) => {
  try {
    let res = await axiosInstance.post("/department/create", data);
    console.log(res);
    return res;
  } catch (error) {
    console.log("errrr in department craetinon", error);
  }
};

export const getAllDepartments = async () => {
  try {
    let res = await axiosInstance.get("/departments");
    console.log(res);
    return res.data;
  } catch (error) {
    console.log("error in department creation", error);
  }
};
