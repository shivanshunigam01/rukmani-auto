import { Container, Widget, Heading } from '../components/Elementor.jsx';

export default function TermsPage() {
  return (
    <Container className="terms-page" boxed parent>
      <Heading>Terms and Conditions</Heading>

      <Widget type="text-editor">
        <h3>Terms and Conditions for Rukmani Auto</h3>
        <p><strong>Last Updated: December 2026</strong></p>

        <h4>1. Agreement to Terms</h4>
        <p>
          By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
          If you do not agree to abide by the above, please do not use this service.
        </p>

        <h4>2. Use License</h4>
        <p>
          Rukmani Auto grants you a limited license to access and use this website for lawful purposes only. You agree not to use the website:
        </p>
        <ul>
          <li>To transmit any unlawful, threatening, abusive, defamatory, obscene, or otherwise objectionable material</li>
          <li>To impersonate or attempt to impersonate any person or entity</li>
          <li>To upload viruses or malicious code</li>
          <li>To spam or send unsolicited messages</li>
          <li>For any purpose that violates any law or regulation</li>
        </ul>

        <h4>3. Product Information</h4>
        <p>
          All information on our website regarding Force Motors vehicles, specifications, pricing, and availability is subject to change without notice.
          We strive for accuracy but do not warrant the completeness or accuracy of the information provided.
        </p>

        <h4>4. Contact Information</h4>
        <p>
          For any questions regarding these terms and conditions, please contact us at:
        </p>
        <ul>
          <li>Email: sales@rukmaniauto.net</li>
          <li>Phone: +91 91246 28427</li>
          <li>Address: AT-Dungripadar, NH-26, Kesinga Road, PO-Thuapadar, Bhawanipatna, Kalahandi, Odisha – 766002</li>
        </ul>

        <h4>5. Disclaimer</h4>
        <p>
          The information, materials, and services provided on this website are provided "as is" without warranties of any kind,
          either expressed or implied. Rukmani Auto disclaims all warranties, express or implied, including but not limited to implied
          warranties of merchantability and fitness for a particular purpose.
        </p>
      </Widget>
    </Container>
  );
}
