import React,{useState} from "react";

import './style.css'
export default function App() {
  const[state,setState]=useState()
  const [data,setData]=useState([])
  function test(e){
    setState(e.target.value)
  }
  const handler=()=>{
    // setData([...data,state])
    setData((data)=>{
      const updatelist=[...data,state]
      console.log(updatelist)
      setState('')
      return updatelist
    })
  }
const remove=(i)=>{
  const updateListData=data.filter((e,id)=>{
    return i!=id
  })
  setData(updateListData)
}
  return (
    <>
    <h1>TO-DO LIST-APP</h1>
    <div>
    <input type="text" value={state}  onChange={(e)=>setState(e.target.value)}placeholder="ADD HERE"/>
    &nbsp; &nbsp;
     <button type="submit" onClick={handler}>Add</button>
     <br/>
     {data.map((list,i)=>{
      return(
        <>
        <li>{list}
          <button value="Remove" onClick={()=>remove(i)} id="a">Remove</button>
        </li>
        </>
      )
      
     })}
    </div>
    </>
  )
}


