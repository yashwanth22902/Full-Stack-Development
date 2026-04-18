import React from "react";
import { BrowserRouter,Routes,Route,Link } from "react-router-dom";
import Aboutus from "./Aboutus";
import Services from "./Services";


export default function App() {
  return (
    <>
    <BrowserRouter>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-12">
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    {/* <a class="navbar-brand" href="#">Navbar</a> */}
    <Link to="/">Navbar</Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          {/* <a class="nav-link active" aria-current="page" href="#">Home</a> */}
          <Link to="/Aboutus">Aboutus</Link>
        </li>
        <li class="nav-item">
          {/* <a class="nav-link" href="#">Link</a> */}
          <Link to="/Services">Services</Link>
        </li>
      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-md-4">
left
        </div>
        <div className="col-md-8">
           <Routes>
            <Route path="/" element={<h1>Main root</h1>}/>
            <Route path="/Aboutus" element={<Aboutus/>}/>
            <Route path="/Services" element={<Services/>}/>
           </Routes>
        </div>
      </div>
    </div>
    </BrowserRouter>
    </>
  )
}


 
 
