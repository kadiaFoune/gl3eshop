import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { APP_URI } from "../conf";

function Inscription({setUser}){

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [password2, setPassword2] = useState("")
    const [secret, setSecret] = useState("")

    const handleSubmit = async (e) => {

        e.preventDefault()

        if(password !== password2){
            alert("Les mots de passe ne correspondent pas")
            return
        }

        try {

            const response = await axios.post(`${APP_URI}/inscription`, {
                email,
                password,
                secret
            })

           if(response.data.status){

                localStorage.setItem("user", JSON.stringify(response.data.data));

                setUser(response.data.data); // 👈 AJOUT

                alert("Compte créé avec succès");

                navigate("/");
}

        } catch(error){
    console.log(error.response?.data);

    alert(error.response?.data?.message || "Erreur lors de l'inscription");
}
    }

    return (
         <main>
            <div id="auth-form">
                <h2>Inscription</h2>

                <form onSubmit={handleSubmit}>

                    <div>
                        <label>Email:</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Mot de passe:</label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Confirmer le mot de passe:</label>

                        <input
                            type="password"
                            value={password2}
                            onChange={(e)=>setPassword2(e.target.value)}
                        />
                    </div>
                    <div>
    <label>Mot secret :</label>

    <input
                type="text"
                value={secret}
                onChange={(e)=>setSecret(e.target.value)}/>
             </div>

                    <div>
                        <input
                            type="submit"
                            value="Créer le compte"
                            className="submit-btn"
                        />
                    </div>

                    <hr/>

                    <p>
                        Vous avez déjà un compte ?
                        <NavLink to="/connexion">
                            Connectez vous
                        </NavLink>
                    </p>

                </form>
            </div>

            <div id="auth-img">
                <img src={require("../img/auth_img.png")}alt="Image d'authentification"/>
            </div>
        </main>
    );
}

export default Inscription;