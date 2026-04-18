import React from 'react'

export default function Homepage() {
    const banner="https://cloudfront.fitnessblender.com/assets/img/homepage/team-2024-720.webp"
    const trainer="https://cloudfront.fitnessblender.com/assets/img/homepage/trainer-series-720.webp"
    const mobile="https://cloudfront.fitnessblender.com/assets/img/about/reward-720.webp"
    const essentials="https://d18zdz9g6n5za7.cloudfront.net/plan/640/640-15647-5-day-challenge-trainer-series-essentials-with-erica-8eba.jpg"
    const levelup="https://d18zdz9g6n5za7.cloudfront.net/plan/640/640-15454-5-day-challenge-trainer-series-level-up-with-tasha-a267.jpg"
    const fb="https://d18zdz9g6n5za7.cloudfront.net/plan/640/640-17367-fb-fit-round-4-strength-hiit-cardio-and-mobility-aa11.jpg"
  return (
    <div>
      <div className="container-fluid mt-5">
      <div className="row">
        <div className="col-md-6">
          <h1>
          Feel Great.<br/>
          Body and Mind.
          </h1>
          <p>
          Choose from hundreds of workouts,<br/> healthy recipes, relaxing meditations, and <br/>expert articles, for a whole body and <br/>mind approach to feeling great.
          </p>
          <input type="submit" value="Jion Now"/>
        </div>
        <div className="col-md-6">
          <img src={banner} alt="" className="img-fluid mx-auto d-block"/>
        </div>
      </div>
      <div className="row">
        <div className="col-md-6 text-center text-dark" style={{backgroundColor:"beige"}}>
          <h2>Trainer Series</h2>
          <p>
          Exercise with your favorite trainer in our new Trainer<br/> Series programs.
          </p>
          <input type="submit" value="View Series" style={{backgroundColor:"black", color:"white", borderRadius:"20px"}}/>
          <img src={trainer} alt="" className="img-fluid"/>
        </div>
        <div className="col-md-6 text-center text-light">
          <h2>Earn a Free Plus Membership</h2>
          <p>
          Share your referral code and every sign up earns <br/>rewards to put toward your membership.
          </p>
          <input type="submit" value="Learn About Rewards" style={{backgroundColor:"black", color:"white", borderRadius:"20px", width:"250px"}}/>
          <img src={mobile} alt="" className="img-fluid"/>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
        <div class="card-group">
  <div class="card">
    <img src={essentials} class="card-img-top" alt=""/>
    <div class="card-body">
      <h5 class="card-title text-center">ESSENTIALS</h5>
      <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
   
    </div>
  </div>
  <div class="card">
    <img src={levelup} class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title text-center">LEVEL UP</h5>
      <p class="card-text">This card has supporting text below as a natural lead-in to additional content.</p>
     
    </div>
  </div>
  <div class="card">
    <img src={fb} class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title text-center">FB-FIT</h5>
      <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.</p>
      
    </div>
  </div>
</div>
        </div>
      </div>
     </div>
    </div>
  )
}
