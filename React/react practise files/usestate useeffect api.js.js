import React from "react";
import { useState,useEffect } from "react";

export default function App() {
  const[state,setState]=useState([])

  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())
            // .then(json=>console.log(json))
            .then(json=>setState(json))
  })
  return (
    <>
    {state.map((list)=>{
      return (
        <>
    <div>
     <ul>
     <li>
        {list.title}
      </li>
     </ul>
    </div>
        </>
      )
    })}
    </>
  )
}

 
