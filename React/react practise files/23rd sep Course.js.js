import React from 'react'

export default function Course() {
    const pic="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpvW95_OXxQq3bpYTTdLG4uAqUBBc-rOSRrg&s"
  return (
   <>
   <h2>Courses</h2>
   <ul>
    <li>HTML</li>
    <li>css</li>
    <li>js</li>
    <li>react</li>
   </ul>
   <img src={pic} alt=''/>
   </>
  )
}
