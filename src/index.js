import React from "react";
import ReactDOM from "react-dom";
// import App from "./App";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Layout from './pages/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Login from './pages/Login';
import Product from './pages/Product';
import Form from './pages/Form';

export default function Call()
{
    return(
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="Services" element={<Services/>}/>
        <Route path="Login" element={<Login/>}/>
        <Route path="Product" element={<Product/>}/>
        <Route path="Form" element={<Form/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
    )
}
const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<Call/>)