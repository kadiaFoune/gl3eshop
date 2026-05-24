import React, { useState } from "react";
import axios from "axios";
import { APP_URI } from "../conf";

function Profil({ user, setUser }) {

    const [formData, setFormData] = useState({
        firstname: user?.firstname || "",
        lastname: user?.lastname || "",
        tel: user?.tel || "",
        Adresse: user?.Adresse || "",
        avatar: user?.avatar || "",
        password: user?.password || ""
    });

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

            const response = await axios.put(
                `${APP_URI}/profil/${user.id}`,
                formData
            );

            if(response.data.status){

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.data)
                );

                setUser(response.data.data);

                alert("Profil mis à jour avec succès");
            }

        } catch(error){

            alert("Erreur lors de la mise à jour");
        }
    };

    return (

        <main>

            <div id="auth-form">

                <h2>Mon Profil</h2>

                <form onSubmit={handleSubmit}>

                    <div>
                        <label>Prénom :</label>

                        <input
                            type="text"
                            name="firstname"
                            value={formData.firstname}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Nom :</label>

                        <input
                            type="text"
                            name="lastname"
                            value={formData.lastname}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Téléphone :</label>

                        <input
                            type="text"
                            name="tel"
                            value={formData.tel}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Adresse :</label>

                        <input
                            type="text"
                            name="Adresse"
                            value={formData.Adresse}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Photo (URL) :</label>

                        <input
                            type="text"
                            name="avatar"
                            value={formData.avatar}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Mot de passe :</label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <input
                            type="submit"
                            value="Mettre à jour"
                            className="submit-btn"
                        />
                    </div>

                </form>

            </div>

            <div id="auth-img">

                <img
                    src={
                        formData.avatar
                        ? formData.avatar
                        : require("../img/user.png")
                    }
                    alt="profil"
                />

            </div>

        </main>
    );
}

export default Profil;