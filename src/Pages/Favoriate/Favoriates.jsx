import React from "react";
import useGetFavoriates from "../../Hooks/FavoriateHooks/useGetFavoriates";
import Favoritecard from "../../Components/FavoriateCard/favoriatecard";
import "./Favoriates.css";

function Favoriates(){

    const favorite = useGetFavoriates();

    console.log(favorite);

    return(
        <div className="favorites-container">

            <h1 className="favorites-title">My Favorites</h1>

            <div className="favorites-grid">
                {favorite.map((f)=>(
                    <Favoritecard key={f.id} favorite={f}/>
                ))}
            </div>

        </div>
    )
}

export default Favoriates;