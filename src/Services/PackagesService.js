import axios from "axios";
import { Package_Api_url } from "./api";

export const getAllpackages=()=>{
    return axios.get(`${Package_Api_url}`);
}
export const getpackagesById=(id)=>{
    return axios.get(`${Package_Api_url}/${id}`);
}