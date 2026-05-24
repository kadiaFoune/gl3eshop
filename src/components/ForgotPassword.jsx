import React, { useState } from "react";
import axios from "axios";
import { APP_URI } from "../conf";
import { NavLink } from "react-router-dom";

function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [secret, setSecret] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                `${APP_URI}/forgot-password`,
                {
                    email,
                    secret
                }
            );

            if(res.data.status){
                setNewPassword(res.data.newPassword);
            }

        } catch(error){

            alert("Informations incorrectes");

        }
    };

    return (
        <main>

            <div id="auth-form">

                <h2>Mot de passe oublié</h2>

                <form onSubmit={handleSubmit}>

                    <div>
                        <label>Email :</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Réponse secrète :</label>

                        <input
                            type="text"
                            value={secret}
                            onChange={(e)=>setSecret(e.target.value)}
                        />
                    </div>

                    <div>
                        <input
                            type="submit"
                            value="Réinitialiser"
                            className="submit-btn"
                        />
                    </div>

                    {
                        newPassword &&
                        <div className="new-password-box">
                            <p>
                                Nouveau mot de passe :
                            </p>

                            <h3>{newPassword}</h3>
                        </div>
                    }

                    <hr/>

                    <p>
                        Retour à la
                        <NavLink to="/connexion">
                            connexion
                        </NavLink>
                    </p>

                </form>

            </div>

            <div id="auth-img">
                <img
                    src={require("../img/auth_img.png")}
                    alt="Image mot de passe oublié"
                />
            </div>

        </main>
    );
}

export default ForgotPassword;