import { useEffect, useState } from "react";
import { getDestinationDetails } from "../../Services/DestinationsService";

function useDestinationDetails(){

    const [destination, setDestination] = useState([]);

    useEffect(()=>{
        getDestinationDetails()
        .then((res)=>{
            console.log(res.data);
            setDestination(res.data);
        })
        .catch((err)=>{
            console.log(err);
        });
    },[]);

    return destination;
}

export default useDestinationDetails;