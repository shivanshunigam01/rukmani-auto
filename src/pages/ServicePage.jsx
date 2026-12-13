import { Container, Widget, Heading, ThemeButton } from '../components/Elementor.jsx';
import { dealership } from '../config/dealership.js';

export default function ServicePage() {
  return (
    <Container className="service-page-container" boxed parent>
      <Heading>Service & Customer Support</Heading>

      <Widget type="text-editor">
        <h3>Professional After-Sales Service</h3>
        <p>
          At Rukmani Auto, we provide comprehensive after-sales service and support for your Force Motors vehicle.
          Our trained technicians ensure your vehicle runs smoothly and efficiently.
        </p>

        <h3>Our Services Include</h3>
        <ul>
          <li><strong>Regular Maintenance:</strong> Scheduled servicing and tune-ups</li>
          <li><strong>Repairs:</strong> Expert repair services for all mechanical and electrical issues</li>
          <li><strong>Genuine Spare Parts:</strong> Original Force Motors spare parts and components</li>
          <li><strong>Warranty Support:</strong> Comprehensive warranty coverage and claims assistance</li>
          <li><strong>Roadside Assistance:</strong> Emergency support and towing services</li>
          <li><strong>Vehicle Inspection:</strong> Pre-purchase and periodic vehicle inspections</li>
          <li><strong>Customization:</strong> Vehicle modifications and customizations</li>
        </ul>

        <h3>Why Choose Our Service Center</h3>
        <ul>
          <li>Authorized Force Motors service center</li>
          <li>Trained and certified technicians</li>
          <li>Latest diagnostic equipment</li>
          <li>Genuine spare parts guaranteed</li>
          <li>Quick turnaround time</li>
          <li>Competitive pricing</li>
          <li>Professional customer care</li>
        </ul>

        <h3>Schedule Service</h3>
        <p>
          Book your vehicle's service appointment now:
        </p>
      </Widget>

      <div style={{ marginTop: '30px', padding: '25px', backgroundColor: '#f0f0f0', borderRadius: '8px', textAlign: 'center' }}>
        <h4>Book Service Appointment</h4>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '15px' }}>
          <ThemeButton href={`tel:${dealership.contact.phoneFormatted}`}>Call to Book</ThemeButton>
          <ThemeButton href={dealership.social.whatsapp}>WhatsApp</ThemeButton>
          <ThemeButton href={`mailto:${dealership.contact.email}?subject=Service Request`}>Email Request</ThemeButton>
        </div>
      </div>
    </Container>
  );
}
