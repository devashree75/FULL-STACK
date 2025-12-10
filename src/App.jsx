import React, { createContext, useState } from 'react';
import User from './components/User';
import State from './hooks/State';
import Form from './hooks/Form';
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import About from "./pages/About";
import Navbar from './components/Navbar';
import ProductDetails from './pages/ProductDetails';

export const userContext = createContext();

const App = () => {
  const [name, setName] = useState("context name");

  return (
    <userContext.Provider value={name}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>

      {/* If you want these, include them OUTSIDE the Routes */}
      {/* <State /> */}
      {/* <Form /> */}
    </userContext.Provider>
  );
};

export default App;
