import React from "react";
import {produits} from "../js/stock";
import BadgeProduit from "./BadgeProduit";
import { useState } from "react";

function Home({panier, setPanier}){
    const [filter, setFilter] = useState({
 nom: '',
 cat: 'Tout',
 prixmin: '',
 prixmax: '',
 })

 const handleFilterChange = (e) => {
 const { name, value } = e.target
 setFilter({ ...filter, [name]: value })
}



const produitsFiltres = produits.filter((produit) => {
 const nomMatch = produit.nom.toLowerCase().includes(filter.nom.toLowerCase())
 const catMatch = filter.cat === 'Tout' || produit.categorie === filter.cat
 const prixMinMatch =
 filter.prixmin === '' || produit.prix >= parseFloat(filter.prixmin)
 const prixMaxMatch =
 filter.prixmax === '' || produit.prix <= parseFloat(filter.prixmax)
 return nomMatch && catMatch && prixMinMatch && prixMaxMatch
})
    return (
         <main>
            <section id="produits">
                <div id="produits-liste">
                    {produitsFiltres.map(produit =>(
                       <BadgeProduit
                      key={produit.id}
                      produit={produit}
                      panier={panier}
                      setPanier={setPanier}
                     />
                    ))}
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src={require("../img/products/product-1.jpg")} alt="Appareil-photo-canon" />
                        </div>
                        <div className="produit-details">
                            <h2>Appareil photo Canon</h2>
                            <h3>35000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="1">+Panier</button>
                            <button className="details-btn" id="1">Détails</button>
                        </div>
                    </div>
                </div>
                <div id="produits-boutons">
                    <a href="produits.html">Voir plus</a>
                </div>
            </section>
            <aside id="filtre">
                <htmlForm>
                    <div className="htmlForm-group">
                        <label htmlFor="nom">Produit:</label>
                        <input type="research" className="form-control" name="nom" id="nom" placeholder="Que cherchez-vous?" value={filter.nom} onChange={handleFilterChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="cat">Categorie:</label>
                        <select name="cat" id="cat" className="form-control" value={filter.cat} onChange={handleFilterChange}>
                            <option value="Tout">Toutes les catégories</option>
                            <option value="Habits/Mode">Habits/Mode</option>
                            <option value="Electronique">Appareils électroniques</option>
                            <option value="Meuble">Meubles</option>
                            <option value="Cosmétique">Produits cosmétiques</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="prixmin">Prix min:</label>
                        <input type="text" className="form-control" name="prixmin" id="prixmin" placeholder="Prix min" value={filter.prixmin} onChange={handleFilterChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="prixmax">Prix max:</label>
                        <input type="text" className="form-control" name="prixmax" id="prixmax" placeholder="Prix max" value={filter.prixmax} onChange={handleFilterChange} />
                    </div>
                    <div>
                        <button className="btn btn-primary" id="btn-filter">Filtrer les produits</button>
                    </div>
                </htmlForm>
            </aside>
        </main>
       
    );
}

export default Home;