import React from "react";

function Contact(){

    return (

        <main>

            <div id="auth-form">

                <h2>Contactez-nous</h2>

                <form>

                    <div>
                        <label htmlFor="nom">Nom :</label>

                        <input
                            type="text"
                            name="nom"
                            id="nom"
                        />
                    </div>

                    <div>
                        <label htmlFor="email">Email :</label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                        />
                    </div>

                    <div>
                        <label htmlFor="sujet">Sujet :</label>

                        <input
                            type="text"
                            name="sujet"
                            id="sujet"
                        />
                    </div>

                    <div>
                        <label htmlFor="message">Message :</label>

                        <textarea
                            name="message"
                            id="message"
                            rows="5"
                        ></textarea>
                    </div>

                    <div>
                        <input
                            type="submit"
                            value="Envoyer"
                            className="submit-btn"
                        />
                    </div>

                </form>

            </div>

            <div id="auth-img">

                <img
                    src={require("../img/auth_img.png")}
                    alt="Image contact"
                />

            </div>

        </main>
    );
}

export default Contact;