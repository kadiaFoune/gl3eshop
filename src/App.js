import logo from './logo.svg';
import Home from './components/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import {Routes,Route,BrowserRouter as Router,Navigate} from 'react-router-dom';
import Cart from './components/Cart';
import Connexion from './components/Connexion';
import Inscription from './components/Inscription';
import Contact from './components/Contact';
import DetailsProduit from './components/DetailsProduit';
import { useState, useEffect } from 'react';
import Checkout from "./components/Checkout";
import ForgotPassword from "./components/ForgotPassword";
import Profil from "./components/Profil";
import MesCommandes from "./components/MesCommandes";
import CommandeDetails from "./components/CommandeDetails";
import Paiement from "./components/Paiement";
function App() {

 const savedPanier = localStorage.getItem('panier')
 const [panier, setPanier] = useState(savedPanier ? JSON.parse(savedPanier) : [])

 const [user, setUser] = useState(null);

useEffect(() => {

   const savedUser = localStorage.getItem("user");

   if(savedUser){
      setUser(JSON.parse(savedUser));
   }

}, []);

 useEffect(() => {
   localStorage.setItem('panier', JSON.stringify(panier))
 }, [panier])

 // logout global
 const handleLogout = () => {
   localStorage.removeItem("user");
   setUser(null);
 };
console.log(user);
 return (
   <Router>
     <Header panier={panier} user={user} onLogout={handleLogout} setUser={setUser} />

     <Routes>

       <Route path='/' element={<Home panier={panier} setPanier={setPanier} />}/>
      <Route path='/panier'element={<Cart panier={panier}setPanier={setPanier}user={user}/>}/>

       <Route path='/connexion'
         element={user ? <Navigate to="/" /> : <Connexion setUser={setUser} />}/>

       <Route path='/inscription' element={<Inscription setUser={setUser} />} />

       <Route path='/signup' element={<Inscription setUser={setUser} />} />

       <Route path='/contact' element={<Contact />} />

       <Route path='/details/:id' element={<DetailsProduit panier={panier} setPanier={setPanier} />} />

       <Route
         path="/checkout"element={user? ( <Checkout panier={panier}user={user}setPanier={setPanier}  /> ): <Navigate to="/connexion" />}/><Route path='/deconnexion'
         element={(() => {
           localStorage.removeItem("user");
           return <Navigate to="/" />;
         })()}
       />
       <Route path="/forgot-password" element={<ForgotPassword />} />
       <Route path="/profil" element={user? <Profil user={user} setUser={setUser} />  : <Navigate to="/connexion" />}/>
       <Route path="/mes-commandes" element={<MesCommandes user={user} />} />
       <Route path="/commandes/:id" element={<CommandeDetails />} />
        <Route path="/paiement" element={<Paiement />} />
       </Routes>
     <Footer/>
   </Router>
 );
}
export default App;