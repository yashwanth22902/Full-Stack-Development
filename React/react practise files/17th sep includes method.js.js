import React from "react";
import { useState } from "react";


export default function App() {
  const Data=['apple','banana','cactus','grapes','watermelon']
  const [fruit,setFruit]=useState(Data)
  return (
   <>
   {fruit.filter(x=>x.includes('r')).map((list)=>{
    return(
      <>
      <li>{list}</li>
      </>
    )
   })}
   </>
  )
}
