import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { APP_URI } from "../conf";

function Paiement() {

    const navigate = useNavigate();
    const location = useLocation();

  const commande = location.state;

    const [mode, setMode] = useState("");

    // Vérifie si la commande existe
    if (!commande) {
        return <p>Aucune commande trouvée</p>;
    }

    const modes = [
        "Carte bancaire",
        "Cinet Pey",
        "PayPal",
        "Carte mobile",
        "Stripe",
        
    ];

   const payer = async () => {

    if (!mode) {
        alert("Veuillez d'abord choisir un mode de paiement");
        return;
    }

    try {

        const res = await axios.post(`${APP_URI}/paiements`, {
            commandeId: Number(commande.id),
            methode: mode,
            montant: Number(commande.total)
        });

        console.log("REPONSE BACKEND :", res.data);

        alert(res.data.message || "Paiement effectué avec succès");

        navigate("/mes-commandes");

    } catch (err) {

    console.log(err);

    alert(err.response?.data?.message || "Erreur lors du paiement");
}
};

    return (

        <main className="paiement-container">

            <h2 className="paiement-title">
                Paiement de la commande #{commande.id}
            </h2>

            <p className="paiement-total">
                Montant à payer : <b>{commande.total} FCFA</b>
            </p>

            <div className="paiement-list">

                {modes.map((m) => (

                    <label
                        key={m}
                        className={`paiement-item ${mode === m ? "active" : ""}`}
                    >

                        <input
                            type="radio"
                            name="paiement"
                            checked={mode === m}
                            onChange={() => setMode(m)}
                        />

                        <span>{m}</span>

                    </label>

                ))}

            </div>

            <div className="paiement-footer">

                <button
                    onClick={payer}
                    className="submit-btn"
                >
                    Payer maintenant
                </button>

            </div>

        </main>
    );
}

export default Paiement;