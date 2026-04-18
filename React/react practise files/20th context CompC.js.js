import React from 'react'
import { useContext } from 'react'
import { context } from './App'
export default function CompC() {
    let x=useContext(context)
  return (
   <>
   {/* <h3>CompC</h3> */}
   <h1>Hello{x}</h1>
   </>
  )
}
