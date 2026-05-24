import React from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { APP_URI } from "../conf";

function Checkout({ user, panier }) {
  const navigate = useNavigate();
  
    const total = panier.reduce(
        (acc, item) => acc + item.qte * item.produit.prix,
        0
    );
    const handleCommande = async () => {

    try {

        const produits = panier.map((item) => ({

            produitId: item.produit.id,
            quantite: item.qte,
            prix: item.produit.prix

        }));

        const response = await axios.post(
            `${APP_URI}/commandes`,
            {
                userId: user.id,
                produits
            }
        );

        if(response.data.status){

            alert("Commande créée avec succès");

            localStorage.removeItem("panier");

            navigate("/");

            window.location.reload();
        }

            } catch(error){

                console.error(error);

                alert("Erreur lors de la commande");
            }
        };

    return (
        <main>

            {/* Livraison */}
            <div id="auth-form">

                <h2>Informations de livraison</h2>

                <form>

                    <div>
                        <label>Nom complet</label>
                        <input
                            type="text"
                            defaultValue={user.firstname || ""}
                        />
                    </div>

                    <div>
                        <label>Email</label>
                        <input
                            type="email"
                            defaultValue={user.email || ""}
                        />
                    </div>

                    <div>
                        <label>Téléphone</label>
                        <input
                            type="text"
                            defaultValue={user.tel || ""}
                        />
                    </div>

                    <div>
                        <label>Adresse de livraison</label>
                        <textarea
                            defaultValue={user.Adresse || ""}
                        ></textarea>
                    </div>

                </form>

            </div>

            {/* Paiement */}
            <div id="auth-form">

                <h2>Paiement</h2>

                <div className="checkout-resume">

                    <p>
                        Nombre de produits :
                        <b> {panier.length}</b>
                    </p>

                    <p>
                        Total :
                        <b> {total} FCFA</b>
                    </p>

                    <hr />

                    <h3>Mode de paiement</h3>

                    <div>
                        <input
                            type="radio"
                            name="paiement"
                            defaultChecked
                        />
                        Orange Money
                    </div>

                    <div>
                        <input
                            type="radio"
                            name="paiement"
                        />
                        Moov Money
                    </div>

                    <div>
                        <input
                            type="radio"
                            name="paiement"
                        />
                        Paiement à la livraison
                    </div>

                   <button className="submit-btn"onClick={handleCommande}>
                      Confirmer la commande
                   </button>

                </div>

            </div>

        </main>
    );
}

export default Checkout;