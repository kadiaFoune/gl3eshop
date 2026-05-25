import React, { useEffect, useState } from "react";
import axios from "axios";
import { APP_URI } from "../conf";
import { useNavigate } from "react-router-dom";

function MesCommandes({ user }) {

    const [commandes, setCommandes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        if (!user) return;

        const fetchData = async () => {
            try {
                const res = await axios.get(
                    `${APP_URI}/commandes/user/${user.id}`
                );

                setCommandes(res.data.data);

            } catch (err) {
                console.log(err);
            }
        };

        fetchData();

    }, [user]);
    const voirDetails = (cmd) => {
        navigate(`/commandes/${cmd.id}`, { state: cmd });
    };

    return (
        <main className="commandes-container">

            <h2 className="title-commandes">Mes commandes</h2>

            {!user ? (
                <p className="empty">Veuillez vous connecter</p>
            ) : commandes.length === 0 ? (
                <p className="empty">Aucune commande disponible</p>
            ) : (
                <div className="commandes-grid">

                    {commandes.map((cmd) => (
                        <div
                            key={cmd.id}
                            className="commande-card"
                            onClick={() => voirDetails(cmd)}
                        >

                            <div className="commande-header">
                                <h3>Commande #{cmd.id}</h3>

                                <span className="status">
                                    {cmd.status}
                                </span>
                            </div>

                            <p className="total">
                                Total : <b>{cmd.total} FCFA</b>
                            </p>

                            <p className="hint">
                                Cliquez pour voir les détails →
                            </p>

                        </div>
                    ))}

                </div>
            )}

        </main>
    );
}

export default MesCommandes;