import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import FCL1 from './images/FCL1.jpg';
import FC2 from './images/FC2.jpg';
import FCL3 from './images/FCL3.jpg';
import card1 from './images/card1.jpg';
import myvideo from './images/myvideo.mp4';
import './Footer.css';

const Home=()=>{
    return(
        <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
 x        <div className="carousel-item active" style={{marginTop:'1rem'}}>
          <img src={FCL1} className="d-block w-100" alt="Slide 1" height={500} />
        </div>
        <div className="carousel-item">
          <img src={FC2} className="d-block w-100" alt="Slide 2" height={500} />
        </div>
        <div className="carousel-item">
          <img src={FCL3} className="d-block w-100" alt="Slide 3" height={500} />
        </div>
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
      <div className="card-container" style={{display:'flex'}}>
      <div className="card" style={{ width: '18rem', marginTop:'5rem', marginLeft:'2rem'}}>
      <img src={card1} className="card-img-top"alt="Card"/>
      <div className="card-body">
        <h5 className="card-title">FRESH JUICE</h5>
        <a href="#" className="btn btn-primary">Buy Now</a>
      </div>
    </div>
     <div className="card" style={{ width: '18rem', marginTop:'5rem', marginLeft:'1rem'}}>
      <img src={card1} className="card-img-top"alt="Card"/>
      <div className="card-body">
        <h5 className="card-title">FRESH JUICE</h5>
        <a href="#" className="btn btn-primary">Buy Now</a>
      </div>
    </div>
    <div className="card" style={{ width: '18rem', marginTop:'5rem', marginLeft:'1rem'}}>
      <img src={card1} className="card-img-top"alt="Card"/>
      <div className="card-body">
        <h5 className="card-title">FRESH JUICE</h5>
        <a href="#" className="btn btn-primary">Buy Now</a>
      </div>
    </div>
     <div className="card" style={{ width: '18rem', marginTop:'5rem', marginLeft:'1rem'}}>
      <img src={card1} className="card-img-top"alt="Card"/>
      <div className="card-body">
        <h5 className="card-title">FRESH JUICE</h5>
        <a href="#" className="btn btn-primary">Buy Now</a>
      </div>
    </div>
     </div>
      <div className="video" style={{marginTop: '3rem',display: 'flex',justifyContent: 'center',width: '100%', height:'30%'}}>
  <video
    style={{ width: '100%', height: '50', maxWidth: '100%'}}autoPlay muted loop controls>
    <source src={myvideo} type="video/mp4" />
  </video>
</div>
 <footer className="main-footer">
      <div className="footer-top">
        <div className="footer-col brand">
          <h2>🍉 FRESH FRUIT</h2>
          <p>Delivering the best fruits & veggies fresh from the farm. Trust us for quality, freshness, and fast delivery.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/shop">Shop Now</a></li>
            <li><a href="/offers">Today's Offers</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/careers">Careers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Customer Support</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/returns">Return Policy</a></li>
            <li><a href="/shipping">Shipping Info</a></li>
            <li><a href="/contact">Contact Support</a></li>
          </ul>
        </div>

        <div className="footer-col newsletter">
          <h4>Join Newsletter</h4>
          <p>Stay updated with our weekly deals and health tips!</p>
          <form>
            <input type="email" placeholder="Your email address" />
            <button type="submit">Subscribe</button>
          </form>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">🌐</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">🐦</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">📸</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">▶️</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} FRESH FRUIT. All rights reserved. | Designed with ❤️</p>
      </div>
    </footer>
      </div>
  
    )
}
export default Home;
