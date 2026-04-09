import { useEffect, useState } from "react";
import { getAllFavoriate } from "../../Services/FavoriateService";

function useGetFavoriates(){

    const [favorites,setFavorites] = useState([]);

    useEffect(()=>{
        getAllFavoriate()
        .then((res)=>{
            setFavorites(res.data)
        })
        .catch((err)=>{
            console.log(err);
        })
    },[])

    return favorites;
}

export default useGetFavoriates;