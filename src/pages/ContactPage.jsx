import { Container, Widget, Heading, ThemeButton } from '../components/Elementor.jsx';
import { dealership } from '../config/dealership.js';

export default function ContactPage() {
  return (
    <Container className="contact-page-container" boxed parent>
      <Heading>Contact Rukmani Auto</Heading>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '40px', alignItems: 'start' }}>
        <Widget type="text-editor">
          <h3>Get in Touch</h3>
          <p>We're here to help! Reach out to us for sales enquiry, test drive booking, service, or any vehicle-related assistance.</p>

          <h4>Phone</h4>
          <p>
            <a href={`tel:${dealership.contact.phoneFormatted}`} style={{ fontSize: '18px', fontWeight: 'bold' }}>
              {dealership.contact.phone}
            </a>
          </p>

          <h4>Email</h4>
          <p>
            <a href={`mailto:${dealership.contact.email}`}>{dealership.contact.email}</a>
          </p>

          <h4>WhatsApp</h4>
          <p>
            <a href={dealership.social.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
          </p>

          <h4>Address</h4>
          <p>
            {dealership.location.fullAddress}
          </p>
        </Widget>

        <Widget type="text-editor">
          <h3>Location</h3>
          <div style={{ marginBottom: '20px', borderRadius: '8px', overflow: 'hidden', height: '300px' }}>
            <iframe
              width="100%"
              height="100%"
              style={{ border: 'none' }}
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyA0s1a7phLN0iaD6-UrcJnrNwMU-RP6CIE&q=${encodeURIComponent(dealership.location.fullAddress)}`}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <ThemeButton href={dealership.social.whatsapp} style={{ display: 'block', marginTop: '20px' }}>
            Chat on WhatsApp
          </ThemeButton>
        </Widget>
      </div>
    </Container>
  );
}
