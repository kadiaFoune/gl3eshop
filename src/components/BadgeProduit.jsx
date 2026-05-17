import React from "react";

function BadgeProduit({produit}){
    return (
<div className="produit-badge">
                        <div className="produit-image">
                            <img src={require(`../img/products/${produit.photo}`)} alt="produit.nom" />
                        </div>
                        <div className="produit-details">
                            <h2>{produit.nom}</h2>
                            <h3>{produit.prix}</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="7">+Panier</button>
                            <button className="details-btn" id="7">Détails</button>
                        </div>
                    </div>
       
    );
}
export default BadgeProduit;