import axios from "axios";
import { Destination_Api_url } from "./api";

export const getDestinationDetails=()=>{
    return axios.get(`${Destination_Api_url}`);
}
export const getDestinationById=(id)=>{
    return axios.get(`${Destination_Api_url}/${id}`)
}