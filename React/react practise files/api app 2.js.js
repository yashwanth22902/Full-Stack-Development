import React from 'react';
// import Data from './Data.json'
import { useState } from 'react';
import './style.css'
export default function App() {
 const pic="https://miro.medium.com/v2/resize:fit:1400/1*zdaj_q66kjXS8rygZ7hOEw.gif"
  fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      // .then(json => console.log(json))
      .then(json=>setState(json))
  const [state, setState] = useState([])
  return (
    <>
      <div className='container mt-5 border border-5'>
        <div className='row'>
          {state.map((list) => {
            return <>
              <div className='col-md-4 mt-3'>
                <div class="card">
                {/* <img src={list.thumbnailUrl} class="card-img-top" alt="..."/> */}
                  <div class="card-body">
                    <img src={pic} alt='' className='w-100 rounded'/>
                  <h3 class="card-title text-center p-2 bg-secondary text-light mt-2">{list.id}</h3>
                    <h3 class="card-title text-center p-2">{list.name}</h3>
                    <h3 class="card-title text-center p-2">{list.username}</h3>
                    <h3 class="card-title text-center p-2">{list.email}</h3>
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

