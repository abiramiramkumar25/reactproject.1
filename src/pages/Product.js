
import './Product.css';
import CD1 from './images/CD1.jpg';
import CD2 from './images/CD2.jpg';
import CD3 from './images/CD3.jpg';
import CD4 from './images/CD4.jpg';
import CD5 from './images/CD5.jpg';
import CD6 from './images/CD6.jpg';
import CD7 from './images/CD7.jpg';
import CD8 from './images/CD8.jpg';
import juice1 from './images/juice1.jpg';
import juice2 from './images/juice2.jpg';
import juice3 from './images/juice3.jpg';
import juice4 from './images/juice4.jpg';
import juice5 from './images/juice5.png';
import juice6 from './images/juice6.jpg';
import juice7 from './images/juice7.jpg';
import juice8 from './images/juice8.jpeg';

const Product=()=>{
    return (
      <div>
      <div style={{display:'flex',marginTop:'5rem',marginLeft:'1rem',flexWrap:'wrap'}}>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"1rem" }}>
      <img src={CD1} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">APPLE <span style={{color:'red'}}>$20</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"1rem"}}>
      <img src={CD2} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">ORANGE <span style={{color:'red'}}>$15</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"1rem"}}>
      <img src={CD3} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">KIWI <span style={{color:'red'}}>$25</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"1rem"}}>
      <img src={CD4} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">DRAGONFRUIT <span style={{color:'red'}}>$17</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    </div>
    {/*------SECOND ROW--------*/ }

     <div style={{display:'flex',marginTop:'5rem',marginLeft:'1rem',flexWrap:'wrap'}}>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem" }}>
      <img src={CD5} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">GUAVA <span style={{color:'red'}}>$20</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={CD6} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">MANGO <span style={{color:'red'}}>$15</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={CD7} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">STRAWBERRY <span style={{color:'red'}}>$25</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
    <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={CD8} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">BLUEBERRY <span style={{color:'red'}}>$17</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     </div>
      {/*------THIRD ROW--------*/ }
      <div style={{display:'flex',marginTop:'5rem',marginLeft:'1rem',flexWrap:'wrap'}}>
      <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice1} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">WATERMELON<span style={{color:'red'}}>$16</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice2} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">MANGO<span style={{color:'red'}}>$20</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice3} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">POMEGRANATE<span style={{color:'red'}}>$21</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice4} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">APPLE<span style={{color:'red'}}>$12</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
      </div>
       {/*------FOURTH ROW--------*/ }
       <div style={{display:'flex',marginTop:'5rem',marginLeft:'1rem',flexWrap:'wrap'}}>
   <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice5} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">ORANGE<span style={{color:'red'}}>$19</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice6} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">BLUEBERRY<span style={{color:'red'}}>$22</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice7} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">STRAWBERRY<span style={{color:'red'}}>$30</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
     <div className="card" style={{ width: "18rem",marginLeft:"1rem",marginTop:"2rem"}}>
      <img src={juice8} className="card-img-top" alt="Example" />
      <div className="card-body">
        <h5 className="card-title">AVOCADO<span style={{color:'red'}}>$23</span></h5>
        <a href="#" className="btn btn-primary">BUY NOW</a>
      </div>
    </div>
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
  );
}
export default Product;
