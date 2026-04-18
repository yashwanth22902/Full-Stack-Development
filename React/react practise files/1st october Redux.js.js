import React from 'react'
// importing createStore
import { createStore } from 'redux'
export default function App() {
  const initialstate=12334
  const reducer=(state=initialstate,action)=>{
    return state
  }
  // creating a store
  const store=createStore(reducer);
  console.log(store.getState())
 return(
<>
<h1>REDUX</h1>
<h2>{store.getState()}</h2>
</>
 )
      
}
