import React from "react";
 import { useState } from "react";
 import '../node_modules/bootstrap/dist/css/bootstrap.css'
 import './style.css'
 export default function App() {
  const [state,setState]=useState('red')
  const handler=(e)=>{
    setState(e.target.value)
   
   

 if("red"=="green"){
    setState(e.target.value('green'))
   }
  else if("green"=="yellow"){
    setState(e.target.value('yellow'))

  }
}
   return (
     <>
     <br/>
     <h1 className={state}>Hello</h1>
     <br/>
     <input type="text" value={state} onChange={handler}/>
     </>
   )
 }
 
