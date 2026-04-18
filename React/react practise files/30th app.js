import { useState } from "react";
import React from 'react'
import Data,{users} from './Data.js'



export default function App() {
  const [state,setState]=useState(Data)
  const [user,setUser]=useState(users)

  return (
    <div>
     <h1>{state}</h1>
     <h4>{user[0].name}</h4>
     <h2>{user[0].age}</h2>
     <h1>{user[1].name}</h1>
     <h2>{user[1].age}</h2>
    
    </div>
  )
}

