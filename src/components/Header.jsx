import React from "react";
import Home from "./Home";
import user_avatar from "../img/user.png";
import { NavLink } from "react-router-dom";

function Header({panier}){
   
 function userMenuToggle(event) {
 const menu = document.querySelector('.menu')
 event.preventDefault()
 menu.classList.toggle('active')

 
}
const panierQte = panier.reduce(
 (nbr, item) => nbr + item.qte, 0
    )
    return (
         <header>
            <div id="header-top">
                <div id="logo-nom">
                    <img src={require("../img/icons/ico-eshop-s.png")} alt="Logo de eshop"/>
                    <h1>Shopez en toute sécurité !</h1>
                </div>
                <div id="user-nav">
                    <div id="user">
                        <div className="profile" onClick={userMenuToggle}>
                            <h3>Username<br/><span>Vu le 01/01/2024</span></h3>
                            <div className="imgBx">
                                <img src={user_avatar} alt ="photo de profil"/>
                            </div>
                        </div>
                        <div className="menu">
                            <ul>
                                <li><NavLink to="/connexion"  ><ion-icon name="log-in-outline"></ion-icon>Connexion</NavLink></li>
                                <li><NavLink to="/inscription"  ><ion-icon name="person-add-outline"></ion-icon>Inscription</NavLink></li>
                                <li><a href="#"><ion-icon name="person-outline"></ion-icon>Profile</a></li>
                                <li><a href="#"><ion-icon name="cart-outline"></ion-icon>Mes commandes</a></li>
                                <li><a href="deconnexion.html"><ion-icon name="log-out-outline"></ion-icon>Déconnexion</a></li>
                            </ul>
                        </div>
                    </div>
                    <nav>
                        <ul>
                            <li><NavLink to="/" className="">Accueil</NavLink></li>
                          <li><NavLink to="/panier" className="">
                            Panier (<span id="nav-panier">{ panierQte }</span>)</NavLink>
                         </li>
                            <li><NavLink to="/contact" className="">Contact</NavLink></li>                        
                        </ul>
                    </nav>
                </div>
            </div>
            <div id="header-banniere">
                <div id="banniere_promo">
                    -20% <br/>
                    Faites le plein du panier &#129321;
                </div>
                <div id="banniere_bouton">
                    <marquee behavior direction>
                    Livraison partout au Mali. Satisfait ou remboursé sur 3 jours !
                    </marquee>
                    <a href="produits.html" class="bouton_rouge">Voir les produits <img src={require("../img/icons/fleche.png")} alt="" /></a>
                </div>
            </div>
        </header>
        

    );
}

export default Header;
