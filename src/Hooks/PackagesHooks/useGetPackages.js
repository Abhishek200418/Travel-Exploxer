import React, { useEffect, useState } from "react";
import { getAllpackages } from "../../Services/PackagesService";

function useGetPackages(){
   const [packages,setpackages]=useState([])

   useEffect(()=>{
    getAllpackages()
    .then((res)=>{
        setpackages(res.data)
    })
    .catch((err)=>{
        console.log(err)
    })
   },[])
   return packages;
}
export default useGetPackages;