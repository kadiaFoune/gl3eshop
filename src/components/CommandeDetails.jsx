import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function CommandeDetails() {

    const location = useLocation();
    const navigate = useNavigate();

    const commande = location.state;
     console.log(commande);
    console.log(commande.produits);

    if (!commande) {
        return <p>Aucune commande trouvée</p>;
    }

    return (

        <main>

            <div id="panier">

                <h2 className="title-commandes">
                    Commande #{commande.id}
                </h2>

                <table>

                    <thead>
                        <tr>
                            <th className="photo">Photo</th>
                            <th className="nom">Nom</th>
                            <th className="prix">Prix (F CFA)</th>
                            <th className="quantite">Quantité</th>
                            <th className="total">Total (F CFA)</th>
                        </tr>
                    </thead>

                    <tbody>

    {commande.DetailsCommandes?.map((item, index) => (

        <tr key={index}>

            <td className="photo">
                <img
                    src={require(`../img/products/${item.produit.photo}`)}
                    alt={item.produit.nom}
                />
            </td>

            <td className="nom">
                {item.produit.nom}
            </td>

            <td className="prix">
                {item.produit.prix} FCFA
            </td>

            <td className="quantite">
                {item.quantite}
            </td>

            <td className="total">
                {item.produit.prix * item.quantite} FCFA
            </td>

        </tr>

    ))}

    

</tbody>

                    <tfoot>

                        <tr>

                            <td colSpan="4" className="grandtotal">
                                GRAND TOTAL (FCFA)
                            </td>

                            <td className="grandtotalv">
                                {commande.total}
                            </td>

                        </tr>

                    </tfoot>

                </table>

                <div id="btns-confirmer-annuler-panier">
                {commande.status === "PAYE" && (
                    <p style={{ color: "green", fontWeight: "bold" }}>
                        ✔ Cette commande a déjà été confirmée
                    </p>
                )}
                    <button
                        onClick={() => navigate("/paiement", { state: commande })}>
                         Procéder au paiement
                    </button>

                </div>

            </div>

        </main>

    );
}

export default CommandeDetails;