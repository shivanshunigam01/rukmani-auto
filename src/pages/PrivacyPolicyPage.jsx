import { Container, Widget, Heading } from '../components/Elementor.jsx';

export default function PrivacyPolicyPage() {
  return (
    <Container className="privacy-policy-page" boxed parent>
      <Heading>Privacy Policy</Heading>

      <Widget type="text-editor">
        <h3>Privacy Policy for Rukmani Auto</h3>
        <p><strong>Last Updated: December 2026</strong></p>

        <h4>1. Introduction</h4>
        <p>
          Rukmani Auto ("we", "us", "our", or "dealership") operates the Rukmani Auto website. This page informs you of our policies
          regarding the collection, use, and disclosure of personal data when you use our website and the choices you have associated with that data.
        </p>

        <h4>2. Information Collection and Use</h4>
        <p>
          We collect several different types of information for various purposes to provide and improve our service to you.
        </p>
        <ul>
          <li><strong>Personal Data:</strong> While using our website, we may ask you to provide us with certain personally identifiable information
          that can be used to contact or identify you ("Personal Data"). This may include:
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Address, State, Province, ZIP/Postal code, City</li>
              <li>Cookies and Usage Data</li>
            </ul>
          </li>
        </ul>

        <h4>3. Use of Data</h4>
        <p>Rukmani Auto uses the collected data for various purposes:</p>
        <ul>
          <li>To provide and maintain our website</li>
          <li>To notify you about changes to our website</li>
          <li>To respond to your inquiries and support requests</li>
          <li>To send promotional communications (with your consent)</li>
          <li>To monitor and analyze usage patterns</li>
        </ul>

        <h4>4. Contact Us</h4>
        <p>
          If you have any questions about this Privacy Policy, please contact us at:
        </p>
        <ul>
          <li>Email: sales@rukmaniauto.net</li>
          <li>Phone: +91 91246 28427</li>
          <li>Address: AT-Dungripadar, NH-26, Kesinga Road, PO-Thuapadar, Bhawanipatna, Kalahandi, Odisha – 766002</li>
        </ul>
      </Widget>
    </Container>
  );
}
