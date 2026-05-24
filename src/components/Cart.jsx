import React from "react";
import CartItem from "./CartItem";
import { Link, useNavigate } from "react-router-dom";

function Cart({ panier, setPanier, user }) {

    const navigate = useNavigate();


    console.log("USER PANIER :", user);
    const handleCheckout = () => {

        if (!user) {

            alert("Veuillez vous connecter");

            navigate("/connexion");

            return;
        }

        navigate("/checkout");
    };

    return (

        <main>

            <div id="panier">

                <table>

                    <thead>
                        <tr>
                            <th className="photo">Photo</th>
                            <th className="nom">Nom</th>
                            <th className="prix">Prix (F CFA)</th>
                            <th className="quantite">Quantité</th>
                            <th className="total">Total (F CFA)</th>
                            <th className="action">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {panier.map((item) => (

                            <CartItem
                                key={item.produit.id}
                                item={item}
                                panier={panier}
                                setPanier={setPanier}
                            />

                        ))}

                    </tbody>

                    <tfoot>

                        <tr>

                            <td colSpan="2" className="grandtotal">
                                GRAND TOTAL (FCFA)
                            </td>

                            <td colSpan="4" className="grandtotalv">

                                {panier.reduce(
                                    (total, item) =>
                                        total + item.qte * item.produit.prix,
                                    0
                                )}

                            </td>

                        </tr>

                    </tfoot>

                </table>

                <div id="btns-confirmer-annuler-panier">

                    <button onClick={handleCheckout}>
                        Confirmer le panier et payer
                    </button>

                    <button
                        id="vider-panier"
                        onClick={() => {

                            const confirmation = window.confirm(
                                "Voulez-vous vraiment vider le panier ?"
                            );

                            if (confirmation) {
                                setPanier([]);
                            }

                        }}
                    >
                        Vider le panier et reprendre
                    </button>

                </div>

            </div>

        </main>

    );
}

export default Cart;