import React from "react";
import {BrowserRouter,Routes,Route} from 'react-router-dom'

export default function App() {
  return (
    <>
    <h1>React Router Dom</h1>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<h1>Main Route</h1>}/>
      <Route path="/About" element={<h2>About Us Page</h2>}/>
      <Route path="/Contact us" element={<h3>Contact Us</h3>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}


