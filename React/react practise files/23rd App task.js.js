import React from "react";
import "./style.css";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Homepage from "./Homepage";
import Aboutus from './Aboutus' 
import Login from './Login'

export default function App() {
 
  return (
    <BrowserRouter>
     <div className="container-fluid mt-5 p-4">
      <div className="row">
        <div className="col-md-12 text-center">
        <h3>
      <Link to="/" style={{textDecoration:"none", color:"black"}}>Homepage</Link>
      &nbsp; &nbsp;
      <Link to="/Aboutus" style={{textDecoration:"none", color:"black"}}>Aboutus</Link>
      &nbsp; &nbsp;
      <Link to="/Login" style={{textDecoration:"none", color:"black"}}>Login</Link> 
      </h3>
        </div>
      </div>
     </div>
     
      <Routes>
      <Route path="/" element={<Homepage/>} />
        <Route path="/Aboutus" element={<Aboutus/>} />
        <Route path="/Login" element={<Login/>} />
      </Routes>
    </BrowserRouter>
    
  );
}
