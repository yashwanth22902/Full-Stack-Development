import React from 'react'

export default function Aboutus() {
  const about="https://cloudfront.fitnessblender.com/assets/img/about/k-d-lake-720.webp"
  const about1="https://d18zdz9g6n5za7.cloudfront.net/team-members/thumb/1-kelli-b5a4.jpg"
  return (
    <>
  <div className='container-fluid mt-5'>
    <div className='row'>
      <div className='col-md-12'>
        <img src={about} alt=''className='w-100 h-50 img-fluid' />
        <h2 className='text-center text-light mt-5 bg-light text-dark'>Created by Trainers</h2>
        <p className='bg-secondary text-light'>
        Fitness Blender was founded by a husband and wife team of personal trainers who thought fitness should be accessible to everyone, regardless of their income. They also felt like there was a lack of reliable health and fitness information on the web, and too many people in the industry were more focused on monetary gain or appearance than they were on good health. In 2010 they launched Fitness Blender with the goal of providing research-backed fitness content with the intent of keeping the core platform free for everyone.
        </p>
        <h4>Our goal is to make <br/> health and fitness <br/> attainable, affordable <br/> and approachable.</h4>
       
      </div>
    </div>
  </div>
  </>
  )
}

