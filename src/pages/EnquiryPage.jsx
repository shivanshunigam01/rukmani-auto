import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Widget, Heading, ThemeButton } from '../components/Elementor.jsx';
import EnquiryPopup from '../components/EnquiryPopup.jsx';
import { dealership } from '../config/dealership.js';

export default function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const modelFromUrl = searchParams.get('model')?.trim() ?? '';
  const [enquiryOpen, setEnquiryOpen] = useState(true);

  return (
    <Container className="enquiry-page-container" boxed parent>
      <Heading>Sales & Enquiry</Heading>

      <Widget type="text-editor">
        <h3>Interested in a Force Motors Vehicle?</h3>
        <p>
          Fill out the form below to send your enquiry, or contact us directly for immediate assistance.
        </p>
      </Widget>

      <EnquiryPopup
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialModel={modelFromUrl}
      />

      <div style={{ marginTop: '40px', padding: '30px', backgroundColor: '#f9f9f9', borderRadius: '8px', textAlign: 'center' }}>
        <h3>Connect with Us Directly</h3>
        <p style={{ marginBottom: '20px' }}>
          Prefer to speak with us directly? Click any of the buttons below:
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <ThemeButton href={`tel:${dealership.contact.phoneFormatted}`}>Call Now</ThemeButton>
          <ThemeButton href={dealership.social.whatsapp} style={{ backgroundColor: '#25D366' }}>WhatsApp</ThemeButton>
          <ThemeButton href={`mailto:${dealership.contact.email}`}>Email Us</ThemeButton>
        </div>
      </div>
    </Container>
  );
}
