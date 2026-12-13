import { Container, Widget, Heading, ThemeButton } from '../components/Elementor.jsx';
import { dealership } from '../config/dealership.js';

export default function TestDrivePage() {
  return (
    <Container className="test-drive-page-container" boxed parent>
      <Heading>Book a Test Drive</Heading>

      <Widget type="text-editor">
        <h3>Experience Our Vehicles</h3>
        <p>
          Schedule a test drive to experience the performance, comfort, and reliability of Force Motors vehicles.
          Our team will help you select the perfect vehicle for your needs.
        </p>

        <h3>Test Drive Process</h3>
        <ol>
          <li><strong>Schedule:</strong> Choose a convenient time for your test drive</li>
          <li><strong>Visit:</strong> Come to our showroom or we can arrange a vehicle demo at your location</li>
          <li><strong>Experience:</strong> Drive the vehicle and experience its features firsthand</li>
          <li><strong>Discuss:</strong> Talk with our team about specifications, pricing, and financing</li>
        </ol>

        <h3>Available Vehicles for Test Drive</h3>
        <ul>
          <li>Force Urbania</li>
          <li>Force Traveller</li>
          <li>Force Trax Gama & Cruiser</li>
          <li>Force Monobus</li>
        </ul>

        <h3>Book Your Test Drive</h3>
        <p>
          Contact us to schedule your test drive:
        </p>
      </Widget>

      <div style={{ marginTop: '30px', padding: '25px', backgroundColor: '#f0f0f0', borderRadius: '8px', textAlign: 'center' }}>
        <h4>Get Your Test Drive Scheduled</h4>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '15px' }}>
          <ThemeButton href={`tel:${dealership.contact.phoneFormatted}`}>Call to Book</ThemeButton>
          <ThemeButton href={dealership.social.whatsapp}>WhatsApp</ThemeButton>
          <ThemeButton href={`mailto:${dealership.contact.email}?subject=Test Drive Request`}>Email Request</ThemeButton>
        </div>
      </div>
    </Container>
  );
}
