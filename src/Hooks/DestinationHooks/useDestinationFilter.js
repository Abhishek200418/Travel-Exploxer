import { useState } from "react";
import useDestinationDetails from "./UseDestinationDetails";

function useDestinationFilter(){

   const desFilter = useDestinationDetails();
   const [search, setSearch] = useState("");

   const filter = desFilter.filter((des) =>
      des.name.toLowerCase().includes(search.toLowerCase()) ||
      des.Country.toLowerCase().includes(search.toLowerCase())
   );

   return { filter, search, setSearch };
}

export default useDestinationFilter;