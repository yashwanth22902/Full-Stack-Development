import React from 'react'

import { useState } from 'react'

export default function App() {
 const [state,setState]=useState("REACT")
 const handler=()=>{
  if(state=="REACT"){
    setState('REACT IS A SINGLE PAGE APPLICTAION')
  }
  else{
    setState('REACT')
  }
  
 }

  return (
    <div>
     <h1>{state}</h1>
     <button onClick={handler} className='bg-info text-dark'>Update</button>
    </div>
  )
}
