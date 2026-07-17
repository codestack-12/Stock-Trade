import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import './index.css';
import Homepage from './LandingPage/home/homepage';
import AboutPage from './LandingPage/about/AboutPage';
import SupportPage from './LandingPage/support/SupportPage';
import PricingPage from './LandingPage/pricing/PricingPage';
import ProductPage from './LandingPage/products/ProductPage';
import Signup from './LandingPage/Signup/Signup';
import NotFound from './LandingPage/NotFound';
import Navbar from './LandingPage/Navbar';
import Footer from './LandingPage/footer';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
 <Navbar />
    <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
 </BrowserRouter>
);


