import React from "react";
import Aboutus from "./Aboutus";
import Course from "./Course";
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'


export default function App() {
  return (
   <>
   <h1>REACT SINGLE PAGE APPLICATION</h1>
   <BrowserRouter>
   {/* <a href="/">Home</a>
   <a href="/aboutus">About us</a>
   <a href="/courses">Courses</a> */}
   <Link to="/">Home</Link>
   <Link to="/aboutus">About us</Link>
   <Link to="/courses">Courses</Link>

   <Routes>
    <Route path="/aboutus" element={<Aboutus/>}/>
    <Route path="/courses" element={<Course/>}/>
   </Routes>
   </BrowserRouter>
   </>
  )
}



