import React from "react";
import useDeleteFavoriate from "../../Hooks/FavoriateHooks/useDeleteFavoriate";
import "./FavoriteCard.css";

function Favoritecard({ favorite }) {

    const { handledelete } = useDeleteFavoriate();

    return (
        <div className="favorite-card">

            <p>{favorite.name}</p>

            <button onClick={() => handledelete(favorite.id)}>
                Delete
            </button>

        </div>
    );
}

export default Favoritecard;