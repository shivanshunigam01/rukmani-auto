import { Container, Widget, Heading } from '../components/Elementor.jsx';

export default function AboutPage() {
  return (
    <Container className="about-page-container" boxed parent>
      <Heading>About Rukmani Auto</Heading>

      <Widget type="text-editor" className="elementor-widget__width-initial">
        <h2>Authorised Force Motors Dealership in Bhawanipatna, Kalahandi, Odisha</h2>

        <p>
          Rukmani Auto is a trusted, authorised Force Motors dealership operating in Bhawanipatna, Kalahandi, Odisha.
          We are committed to providing premium commercial vehicles, exceptional customer service, and comprehensive
          after-sales support to our valued clients across the region.
        </p>

        <h3>Our Dealership</h3>
        <p>
          Located at AT-Dungripadar, NH-26, Kesinga Road, we serve customers across Kalahandi and neighbouring districts.
          Our state-of-the-art showroom and service facility showcase the complete range of Force Motors commercial vehicles.
        </p>

        <h3>Our Vehicle Range</h3>
        <p>
          We offer an extensive selection of Force Motors vehicles including:
        </p>
        <ul>
          <li><strong>Force Urbania</strong> - Modern passenger van platform for urban mobility</li>
          <li><strong>Force Traveller</strong> - Dominant light commercial vehicle with school bus and special variants</li>
          <li><strong>Force Trax Gama & Cruiser</strong> - Reliable commercial vehicles for cargo and passenger transport</li>
          <li><strong>Force Monobus</strong> - Efficient passenger and school bus solutions</li>
        </ul>

        <h3>Our Services</h3>
        <p>
          Beyond vehicle sales, we provide:
        </p>
        <ul>
          <li>Test drive experience</li>
          <li>Vehicle financing assistance</li>
          <li>Professional after-sales service</li>
          <li>Genuine spare parts</li>
          <li>Warranty and insurance support</li>
        </ul>

        <h3>Contact Us</h3>
        <p>
          <strong>Phone:</strong> +91 91246 28427<br />
          <strong>Email:</strong> sales@rukmaniauto.net<br />
          <strong>WhatsApp:</strong> <a href="https://wa.me/919124628427">Message us</a><br />
          <strong>Address:</strong> AT-Dungripadar, NH-26, Kesinga Road, PO-Thuapadar, Bhawanipatna, Kalahandi, Odisha – 766002
        </p>
      </Widget>
    </Container>
  );
}
