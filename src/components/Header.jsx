import React from "react";
import user_avatar from "../img/user.png";
import { NavLink } from "react-router-dom";

function Header({ panier, user, onLogout }) {

 function userMenuToggle(event) {
   const menu = document.querySelector('.menu')
   event.preventDefault()
   menu.classList.toggle('active')
 }

 const panierQte = panier.reduce((nbr, item) => nbr + item.qte, 0);

 return (
   <header>
     <div id="header-top">

       <div id="logo-nom">
         <img src={require("../img/icons/ico-eshop-s.png")} alt="Logo"/>
         <h1>Shopez en toute sécurité !</h1>
       </div>

       <div id="user-nav">

         <div id="user">

           <div className="profile" onClick={userMenuToggle}>
             <h3>
               {user ? user.email || user.login : "Invité"}
               <br />
               <span>Vu aujourd'hui</span>
             </h3>

             <div className="imgBx">
          <img src={user?.avatar? user.avatar : user_avatar }alt="profil"/>
             </div>
           </div>

           <div className="menu">
             <ul>

               {!user && (
                 <>
                   <li>
                     <NavLink to="/connexion">
                       <ion-icon name="log-in-outline"></ion-icon>
                       Connexion
                     </NavLink>
                   </li>

                   <li>
                     <NavLink to="/inscription">
                       <ion-icon name="person-add-outline"></ion-icon>
                       Inscription
                     </NavLink>
                   </li>
                 </>
               )}

               {user && (
                 <>
                   <li>
                    <NavLink to="/profil">
                       <ion-icon name="person-outline"></ion-icon>
                       Profil
                     </NavLink>
                   </li>

                   <li>
                  <NavLink to="/mes-commandes">
                       <ion-icon name="cart-outline"></ion-icon>
                       Mes commandes
                     </NavLink>
                   </li>

                   <li>
                     <NavLink to="/deconnexion" onClick={onLogout}>
                       <ion-icon name="log-out-outline"></ion-icon>
                       Déconnexion
                     </NavLink>
                   </li>
                 </>
               )}

             </ul>
           </div>

         </div>

         <nav>
           <ul>
             <li><NavLink to="/">Accueil</NavLink></li>
             <li>
               <NavLink to="/panier">
                 Panier (<span>{panierQte}</span>)
               </NavLink>
             </li>
             <li><NavLink to="/contact">Contact</NavLink></li>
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
                    <a href="produits.html" className="bouton_rouge">Voir les produits <img src={require("../img/icons/fleche.png")} alt="" /></a>
                </div>
            </div>

   </header>
 );
}

export default Header;