import React from "react";
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import { useState,useEffect } from "react";

export default function App() {
  const[state,setState]=useState('')
  const[search,setSearch]=useState()

 useEffect(()=>{
  fetch('https://api.openweathermap.org/data/2.5/weather?q=Hyderabad&appid=6f9ce5de9d233616f3b3bbd6f7c99553')
            .then(res=>res.json())
            // .then(json=>console.log(json))
            .then(json=>setState(json.main.temp))
})
  return (
   <>

   <h1 className="text-center text-danger mt-5">{state}</h1>
   </>
  )
}
