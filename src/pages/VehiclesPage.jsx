import { Link } from 'react-router-dom';
import { Container, Widget, Heading } from '../components/Elementor.jsx';
import { products } from '../data/home.js';

export default function VehiclesPage() {
  return (
    <Container className="vehicles-page-container" boxed parent>
      <Heading>Explore Our Vehicles</Heading>

      <Widget type="text-editor">
        <p>
          Discover our complete range of Force Motors commercial vehicles, designed for reliability, performance, and efficiency.
          Select any vehicle to learn more details and book a test drive.
        </p>
      </Widget>

      <Container className="vehicles-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '40px' }}>
        {products.map((product) => (
          <Link key={product.href} to={product.href} className="vehicle-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Widget type="html" className="vehicle-card-image">
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
            </Widget>
            <Widget type="text-editor">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <button className="themebtn" style={{ marginTop: '15px' }}>Learn More</button>
            </Widget>
          </Link>
        ))}
      </Container>
    </Container>
  );
}
