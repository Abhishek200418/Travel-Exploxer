import axios from "axios";
import { Favoriate_Api_url } from "./api";

export const getAllFavoriate=()=>{
return axios.get(`${Favoriate_Api_url}`)
}
export const deleteFavoriatesByid=(id)=>{
    return axios.delete(`${Favoriate_Api_url}/${id}`)
}
export const addFavoriates=(favoriate)=>{
    return axios.post(`${Favoriate_Api_url}`,favoriate)
}