import { addFavoriates } from "../../Services/FavoriateService";

function useAddFavoriate(){

    const handleAdd = (destination) => {

        const newFavorite = {
            name: destination.name
        };

        addFavoriates(newFavorite)
        .then(()=>{
            console.log("Added to favorites...");
        });

    };

    return { handleAdd };
}

export default useAddFavoriate;