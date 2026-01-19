import axiosConfig from "./axiosConfig";
import { baseUrl } from "./BaseURL";

export const getData = async () => {
  return await axiosConfig("get", `${baseUrl}/moviecollection`, "");
};
export const addData = async (reqBody) => {
  return await axiosConfig("post", `${baseUrl}/moviecollection`, reqBody);
};
export const deleteData = async (id) => {
  return await axiosConfig("delete", `${baseUrl}/moviecollection/${id}`, {});
};
export const editData = async (id, reqBody) => {
  return await axiosConfig("put", `${baseUrl}/moviecollection/${id}`, reqBody);
};
