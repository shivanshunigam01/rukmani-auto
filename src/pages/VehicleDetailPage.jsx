import { Link, Navigate, useParams } from 'react-router-dom';
import { Container, Widget, Heading } from '../components/Elementor.jsx';
import { products } from '../data/home.js';
import { dealership } from '../config/dealership.js';

const TRAVELLER_SLUG = 'traveller';

export default function VehicleDetailPage() {
  const { slug } = useParams();

  if (slug === TRAVELLER_SLUG) {
    return <Navigate to="/vehicles/traveller" replace />;
  }

  const vehicle = products.find((p) => p.href.startsWith('/') && p.href.includes(slug));

  if (!vehicle) {
    return (
      <Container className="vehicle-detail-page" boxed parent>
        <Heading>Vehicle Not Found</Heading>
        <Widget type="text-editor">
          <p>The vehicle you're looking for is not available.</p>
          <Link to="/vehicles" className="themebtn">Back to Vehicles</Link>
        </Widget>
      </Container>
    );
  }

  return (
    <Container className="vehicle-detail-page" boxed parent>
      <Widget type="html">
        <img src={vehicle.image} alt={vehicle.name} style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', borderRadius: '8px', marginBottom: '30px' }} />
      </Widget>

      <Heading>{vehicle.name}</Heading>

      <Widget type="text-editor">
        <p>{vehicle.description}</p>

        <h3>Key Features</h3>
        <p>Contact us for detailed specifications, pricing, and availability information.</p>

        <h3>Get More Information</h3>
        <p>
          Interested in this vehicle? Contact us to:
        </p>
        <ul>
          <li>Get detailed specifications and pricing</li>
          <li>Schedule a test drive</li>
          <li>Discuss financing options</li>
          <li>Learn about special offers</li>
        </ul>

        <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h4>Contact Rukmani Auto</h4>
          <p>
            <strong>Phone:</strong> <a href={`tel:${dealership.contact.phoneFormatted}`}>{dealership.contact.phone}</a><br />
            <strong>Email:</strong> <a href={`mailto:${dealership.contact.email}`}>{dealership.contact.email}</a><br />
            <strong>WhatsApp:</strong> <a href={dealership.social.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
          </p>
        </div>
      </Widget>

      <Widget type="html" style={{ marginTop: '30px' }}>
        <Link to="/vehicles" className="themebtn">Back to All Vehicles</Link>
      </Widget>
    </Container>
  );
}
