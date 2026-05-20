import React from "react";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";

 function Cart({panier, setPanier}){

 
    return (
       <main>
            <div id="panier">
                <table>
                    <thead>
                        <tr>
                            <th className="photo">Photo</th>
                            <th className="nom">Nom</th>
                            <th className="prix">Prix (F CFA)</th>
                            <th className="quantite">Quantité</th>
                            <th className="total">Total (F CFA)</th>
                            <th className="action">Action</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                            {panier.map((item) => (
                                <CartItem
                                key={item.produit.id}
                                item={item}
                               panier={panier}
                               setPanier={setPanier}
                                />
                            ))}
                    </tbody>
                    
                    <tfoot>
                            <tr>
                            <td colSpan="2" className="grandtotal">GRAND TOTAL (FCFA)</td>
                            <td colSpan="4" className="grandtotalv">
                            {panier.reduce(
                            (total, item) => total + item.qte * item.produit.prix, 0
                            )}
                            </td>
                            </tr>
                    </tfoot>
                </table>
                    <div id="btns-confirmer-annuler-panier">
                    <Link to="/checkout"><button>Confirmer le panier et payer</button></Link>
                    <button id="vider-panier" 
                       onClick={() => { 
                        const confirmation = window.confirm("Voulez-vous vraiment vider le panier ?");
                        if (confirmation){
                             setPanier([]);
                             }}}>Vider le panier et reprendre
                    </button>
                   </div>
            </div>
        </main>
    );
}
export default Cart;