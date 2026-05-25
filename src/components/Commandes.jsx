import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Commandes() {

    const [commandes, setCommandes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:8000/commandes")
            .then(res => setCommandes(res.data.data));
    }, []);

    return (
        <main>
            <h2>Mes commandes</h2>

            {commandes.map(cmd => (
               <div
    key={cmd.id}
    className="commande-card"
    onClick={() => navigate(`/commandes/${cmd.id}`)}
    style={{ cursor: "pointer" }}
>
                    <p>Commande #{cmd.id}</p>
                    <p>Total : {cmd.total}</p>
                    <p>Status : {cmd.status}</p>
                </div>
            ))}
        </main>
    );
}

export default Commandes;