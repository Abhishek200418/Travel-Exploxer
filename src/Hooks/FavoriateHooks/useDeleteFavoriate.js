import { deleteFavoriatesByid } from "../../Services/FavoriateService";

function useDeleteFavoriate(){

    const handledelete = (id) => {
        deleteFavoriatesByid(id)
        .then(()=>{
            console.log("Deleted successfully");
            window.location.reload();
        })
        .catch((err)=>{
            console.log(err);
        });
    }

    return { handledelete };
}

export default useDeleteFavoriate;