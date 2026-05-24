import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { APP_URI } from "../conf";

function Connexion({setUser}){

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // Empêcher accès si déjà connecté
    useEffect(() => {

        const user = localStorage.getItem("user");

        if(user){
            navigate("/");
        }

    }, [navigate]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                `${APP_URI}/connexion`,
                formData
            );

            if(response.data.status){

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.data)
                );

                setUser(response.data.data); // 👈 AJOUT IMPORTANT

                navigate("/");
}

        } catch(error){

            alert("Login ou mot de passe incorrect");

        }

    };

    return (
        <main>

            <div id="auth-form">

                <h2>Connexion</h2>

                <form onSubmit={handleSubmit}>

                    <div>
                        <label htmlFor="email">Email:</label>

                        <input
                            type="text"
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Mot de passe:</label>

                        <input
                            type="password"
                            name="password"
                            id="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <input
                            type="submit"
                            value="Se connecter"
                            className="submit-btn"
                        />
                    </div>

                    <hr/>

                    <p>
                        Vous n'avez pas de compte ?
                        <NavLink to="/inscription">
                            Créez votre compte
                        </NavLink>
                    </p>

                </form>
                <NavLink to="/forgot-password">
                    Mot de passe oublié ?
                </NavLink>

            </div>

            <div id="auth-img">
                <img src={require("../img/auth_img.png")}alt="Image d'authentification" />
            </div>

        </main>
    );
}

export default Connexion;