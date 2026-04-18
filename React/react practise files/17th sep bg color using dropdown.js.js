import React from "react";
 import { useState } from "react";
 import '../node_modules/bootstrap/dist/css/bootstrap.css'
 import './style.css'
 export default function App() {
  const [state,setState]=useState('red')
  const handler=(e)=>{
    setState(e.target.value)
}
   return (
     <>
     <br/>
      <h1 className={state}>Hello </h1> 
      <select value={state} onChange={handler}> 
      <option value='red'>Red</option>
      <option value='green'>green</option>
      <option value='yellow'>yellow</option>
     </select>
       
   
     <br/>
      {/* <input type="text"  value={state} onChange={handler}/> */}
     </>
   )
 }
 
