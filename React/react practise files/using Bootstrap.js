import ReactDom from 'react-dom/client'
import './style.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
const pic = "https://cdn.pixabay.com/photo/2024/07/31/15/13/green-8935080_640.jpg"
const pic2 = "https://cdn.pixabay.com/photo/2023/12/13/15/24/st-isaacs-cathedral-8447100_640.jpg"
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
  <>
    <div className='container'>
      <div className='row'>
        <div className='col-md-6 bg-dark text-warning border border-5 fw-semibold'>
          The last two years have changed the way businesses reach their customers and content teams are cranking out more content than ever before. With so much time and resources going into content, what if it wasn’t delivering the results you expected?
          We surveyed over 800 content marketers to uncover the latest trends in content marketing, including how businesses are driving growth with content, measuring content performance, and thinking about the future.
          The Content Matters 2022 Report dives into major takeaways, including:
          Everyone wants to do more video—if they only had the resources.
          Almost half don’t know how their content is performing—leaving them making key content decisions by gut feel.
          Tracking revenue back to content is hard—really hard.
          More people are creating more content—and spending more money doing so.
          Content chiefly drives top-of-funnel activities—like brand awareness on owned channels.
        </div>
        <div className='col-md-6 text-danger bg-warning fw-semibold'>
          <h1 className='text-success'>REACT USING BOOTSTRAP</h1>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>BOOTSTARP</li>
            <li>JAVASCRIPT</li>
            <li>REACT</li>
          </ul>
        </div> 
      </div>
      <div className='row border border-5 fw-semibold'>
        <div className='col-md-12 bg-success text-warning mt-2 p-3'>
          Google and YouTube are the most visited websites on the internet. Not only are they at the top of the list—they’re visited up to 752% more than the third most-visited website, Reddit.

          The number of people they attract makes them two of the best vehicles to increase your site's visibility. They determine whether or not a page is visible using a web crawler, a bot that automatically reads and understands a webpage.

          Content allows web crawlers to understand what your page is about. If you create well-optimized content, the bots will tell sites like Google and YouTube to share it in their search results.

          Nurture Your Target Audience

        </div>
      </div>
      <div className='row bg-dark mt-1 h-50 border border-5 fw-semibold'>
        <div className='col-md-4 mt-2 p-2'>
          <div class="card">
            <img src={pic} className='img-fluid' alt='' />
            <div class="card-body">
              <h5 class="card-title" id='c'>Card title</h5>
              <p class="card-text" id='a'>Some quick example text to build on the card title and make up the bulk of the card's content.Yaswanth Reddy</p>
              <a href="#" class="btn btn-primary" id='one'>Go somewhere</a>
            </div>
          </div>
        </div>
        <div className='col-md-4 text-info mt-3 p-1 fw-semibold'>
          Nearly two months have passed since India's triumph in the T20 World Cup 2024, but the celebrations continue.

          On Wednesday (August 21), Rohit Sharma, after being honored as Men's International Cricketer of the Year at the CEAT Cricket Rating Awards, credited three cricket legends as the pillars of Indian cricket, attributing much of the national team's success in the T20 World Cup 2024 to their influence and support.
          Nearly two months have passed since India's triumph in the T20 World Cup 2024, but the celebrations continue.

On Wednesday (August 21), Rohit Sharma, after being honored as Men's International Cricketer of the Year at the CEAT Cricket Rating Awards, credited three cricket legends as the pillars of Indian cricket, attributing much of the national team's success in the T20 World Cup 2024 to their influence and support.
        </div>
        <div className='col-md-4 mt-2 p-2 fw-semibold'>
          <div class="card">
            <img src={pic} className='img-fluid' alt='' />
            <div class="card-body">
              <h5 class="card-title" id='d'>Card title</h5>
              <p class="card-text" id='b'>Some quick example text to build on the card title and make up the bulk of the card's content.Yaswanth Reddy</p>
              <a href="#" class="btn btn-primary" id='two'>Go somewhere</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);