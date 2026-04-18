import React from "react";
import {useState, useEffect } from "react";

export default function App() {
  var[value,setValue]=useState(0)
  useEffect(()=>{console.log('clicked')},[])
  function test(){
    setValue(value+1)
  }
   return (
    <>
   <h1 className="text-danger"> {value}</h1> 
     <button onClick={test} className="btn-lg btn btn-primary">Click me</button>
    </>
   )
 }
 
