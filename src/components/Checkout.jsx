import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { APP_URI } from "../conf";

function Checkout({ user, panier,  setPanier }) {
    const navigate = useNavigate();

    const [modePaiement, setModePaiement] = useState("");
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        firstname: user.firstname || "",
        email: user.email || "",
        tel: user.tel || "",
        adresse: user.Adresse || ""
    });

    const total = panier.reduce(
        (acc, item) => acc + item.qte * item.produit.prix,
        0
    );

    const handleCommande = async () => {
        if (loading) return;

        setLoading(true);
        if (
            !form.firstname.trim() ||
            !form.email.trim() ||
            !form.tel.trim() ||
            !form.adresse.trim()
        ) {
            alert("Veuillez renseigner les informations pour confirmer la commande");
            return;
        }

       
        if (!modePaiement) {
            alert("Veuillez d'abord choisir un mode de paiement pour confirmer la commande");
            return;
        }

        try {
            const produits = panier.map((item) => ({
                produitId: item.produit.id,
                quantite: item.qte,
                prix: item.produit.prix
            }));
        
            const response = await axios.post(`${APP_URI}/commandes`, {
                userId: user.id,
                produits
            });

           if (response.data.status) {

    alert("Commande créée avec succès");

    localStorage.removeItem("panier");
    setPanier([]);

    navigate("/mes-commandes", {
        state: {
            commande: response.data.data,
            modePaiement,
            adresse: form.adresse
        }
    });
}

        } catch (error) {
            setLoading(false);
            console.error(error);
            alert("Erreur lors de la commande");
        }
    };

    return (
        <main>

            {/* LIVRAISON */}
            <div id="auth-form">
                <h2>Informations de livraison</h2>

                <form>
                    <div>
                        <label>Nom complet</label>
                        <input
                            type="text"
                            value={form.firstname}
                            onChange={(e) =>
                                setForm({ ...form, firstname: e.target.value })
                            }
                        />
                    </div>

                    <div>
                        <label>Email</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />
                    </div>

                    <div>
                        <label>Téléphone</label>
                        <input
                            type="text"
                            value={form.tel}
                            onChange={(e) =>
                                setForm({ ...form, tel: e.target.value })
                            }
                        />
                    </div>

                    <div>
                        <label>Adresse</label>
                        <textarea
                            value={form.adresse}
                            onChange={(e) =>
                                setForm({ ...form, adresse: e.target.value })
                            }
                        />
                    </div>
                </form>
            </div>

            {/* PAIEMENT */}
            <div id="auth-form">
                <h2>Paiement</h2>

                <p>
                    Total : <b>{total} FCFA</b>
                </p>

                <h3>Mode de paiement</h3>

                {["Orange Money", "Moov Money", "Paiement à la livraison", ].map((m) => (
                    <div className="paiement-option" key={m}>
                        <input
                            type="radio"
                            name="paiement"
                            checked={modePaiement === m}
                            onChange={() => setModePaiement(m)}
                        />
                        <label>{m}</label>
                    </div>
                ))}

               <button
                    className="submit-btn"
                    onClick={handleCommande}
                    disabled={loading}
                >
                    {loading ? "Confirmation..." : "Confirmer la commande"}
                </button>
            </div>

        </main>
    );
}

export default Checkout;