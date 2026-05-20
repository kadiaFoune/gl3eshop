import logo from './logo.svg';
import Home from './components/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import {Routes, Route, BrowserRouter as Router} from 'react-router-dom';
import Cart from './components/Cart';
import Connexion from './components/Connexion';
import Inscription from './components/Inscription';
import Contact from './components/Contact';
import DetailsProduit from './components/DetailsProduit';
import { useState, useEffect } from 'react';
import Checkout from "./components/Checkout";

function App() {
 const savedPanier = localStorage.getItem('panier')
 const [panier, setPanier] = useState(savedPanier ? JSON.parse(savedPanier) : [])
 useEffect(() => {localStorage.setItem('panier', JSON.stringify(panier))}, [panier])
  return (
    <>
    <Router>
     <Header panier={panier} />
      <Routes>
          <Route path='/' element={<Home panier={panier} setPanier={setPanier} />}></Route>
          <Route path='/panier' element={<Cart panier={panier} setPanier={setPanier} />}></Route>
          <Route path='/connexion' element={<Connexion/>}></Route>
          <Route path='/inscription' element={<Inscription/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
          <Route path='/details/:id' element={<DetailsProduit panier={panier} setPanier={setPanier} />}></Route>
          <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer/>
    </Router>
    </>
  );
}

export default App;
