import React, { useMemo } from "react";
import { useState} from "react";
export default function App() {
  const [add,setAdd]=useState(0)
  const[minus, SetMinus]=useState(100)
  const addition=()=>{
    setAdd(add+1)
  }
  const deletion=()=>{
    SetMinus(minus-1)
  }
  // const multiply=()=>{
  //   console.log('react')
  //   return add*5
  // }
  const multiplication=useMemo(function multiply(){
    console.log("React")
   return add*5
    },[add])
  return (
   <>
   <br/>
   
   <br/>
   <br/>
  <h1>{add}</h1>
  {/* <h2>{multiply()}</h2> */}
  <h2>{multiplication}</h2>
  <h3>{minus}</h3>
   <br/>
   <button onClick={addition} >Increment</button>
   <button onClick={deletion}>Decrement</button>

   </>
  )
}
