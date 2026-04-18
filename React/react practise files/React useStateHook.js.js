import { useState } from "react";
import React from 'react'

export default function App() {
    const [state,setState]=useState('react is a Single Page apllication')
    const [age,setage]=useState(24)
  return (
    <div>
      <h1>RAMIREDDY YASWANTH REDDY</h1>
      <h2>{state}</h2>
      <h3>{age}</h3>
    </div>
  )
}
