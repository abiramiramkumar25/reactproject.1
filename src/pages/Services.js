
const services =[
  {
    id: 1,
    title: 'Free Delivery',
    description: 'We provide free delivery for all purchases above ₹499.'},
  {
    id: 2,
    title: '24/7 Customer Support',
    description: 'Reach out to us any time via phone or chat for assistance.'},
  {
    id: 3,
    title: 'Easy Returns',
    description: 'Not satisfied? Return within 7 days for a full refund.'},
  {
    id: 4,
    title: 'Cash on Delivery',
    description: 'Pay only when the product is delivered to your door.'},
];

const Services=()=>{
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Our Services</h2>
      <div style={styles.servicesContainer}>
        {services.map((service) => (
          <div key={service.id} style={styles.card}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center'
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '20px'
  },
  servicesContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  },
  card: {
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#f9f9f9'
  },
};
<div>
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
export default Services;

