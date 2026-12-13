import { Container, Widget, Heading, ThemeButton } from './Elementor.jsx';

export default function CareerCta() {
  return (
    <Container id="621f134f" className="career-cta-sec" boxed parent>
      <Heading id="7d045126" animation="fadeInDown">
        Ready to Experience Premium Mobility?
      </Heading>
      <Widget id="350e3e8a" type="text-editor" className="elementor-widget__width-initial" animation="fadeInUp" delay={400}>
        <p>Connect with Rukmani Auto for sales enquiry, test drive, service, or any vehicle-related assistance.</p>
      </Widget>
      <Widget id="5e129044" type="html" animation="fadeInUp" delay={800}>
        <ThemeButton href="/contact">Get in Touch</ThemeButton>
      </Widget>
    </Container>
  );
}
