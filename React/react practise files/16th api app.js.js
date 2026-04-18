import React from 'react';
// import Data from './Data.json'
import { useState,useEffect } from 'react';
import './style.css'
export default function App() {
  const [state, setState] = useState([])
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then(res=>res.json())
    // .then(json=>console.log(json))
    .then(json=>setState(json))
  })
  return (
    <>
    <div className="input-group mb-3 w-50 mt-5" id='a'>
  <input type="text" class="form-control" placeholder="Search For products" aria-label="Recipient's username" aria-describedby="button-addonode_n2"/>
  <button className="btn btn-outline-warning text-primary" type="button" id="button-addon2">Search</button>
</div>
      <div className='container mt-5'>
        <div className='row'>
          {state.map((list) => {
            return <>
              <div className='col-md-4 mt-3'>
             
                <div class="card">  
                  <div class="card-body">
                    <img src={list.image} alt='' className='w-100 rounded' id='mypic'/>
                  <h3 class="card-title text-center p-2 bg-secondary text-light mt-2" >{list.id}</h3>
                   <h3 class="card-title text-center" id='one'>{list.title}</h3>
                  </div>
                </div>
              </div>
            </>
          })}
        </div>
      </div>
    </>
  )
}
 
