import React from "react";  
import { NavLink } from "react-router-dom";

function Connexion(){
    return (
        <main>
            <div id="auth-form">
                <h2>Connexion</h2>
                <form method="post" action="">
                    <div>
                        <label htmlFor="lo">Login:</label>
                        <input type="text" name="lo" id="lo"/>
                    </div>
                    <div>
                        <label htmlFor="mp">Mot de passe:</label>
                        <input type="password" name="mp" id="mp"/>
                    </div>
                    <div>
                        <input type="submit" value="Se connecter" className="submit-btn"/>
                    </div>
                    <hr/>
                    <p>
                        Vous n'avez pas de compte ? <NavLink to="/auth-form">Créez votre compte</NavLink>
                    </p>
                </form>
            </div>
            <div id="auth-img">
                <img src={require("../img/auth_img.png")} alt="Image d'authentification"/>
            </div>
        </main>

    );
}
export default Connexion;