import React from "react";
import Aboutus from "./Aboutus";
import Course from "./Course";
import {BrowserRouter,Routes,Route, Router} from 'react-router-dom'


export default function App() {
  return (
   <>
   <h1>REACT SINGLE PAGE APPLICATION</h1>
   <BrowserRouter>
   <Routes>
    <Route path="/aboutus" element={<Aboutus/>}/>
    <Route path="/courses" element={<Course/>}/>
   </Routes>
   </BrowserRouter>
   </>
  )
}



