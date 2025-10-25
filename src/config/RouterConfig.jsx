import React from "react";
import {Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Contact from "../pages/Contact";
import Help from "../pages/Help";
import NotFoundPage from "../pages/NotFoundPage";

export default function RouterConfig(){
    return(
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFoundPage />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Help" element={<Help />} />
        </Routes>
    )
}