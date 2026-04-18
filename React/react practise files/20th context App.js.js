import { createContext } from "react";
import React from "react";
import CompA from "./CompA";
export const context=createContext()
export default function App() {
  let uid="MouriTech"
  return (
    <>
    <context.Provider value={uid}>
    <CompA/>
    </context.Provider>
   
    </>
  )
}


