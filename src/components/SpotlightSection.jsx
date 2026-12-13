import { Container, Widget, Heading } from './Elementor.jsx';

function SpotCard({ n, label, title, href = "/contact", readMore = false }) {
  return (
    <a href={href} className={`spot-card spot-card-${n}`}>
      <span className="forcethembtn whtbtn">
        <div>{label}</div>
      </span>
      <div className="spot-card-content">
        <h4>{title}</h4>
        {readMore && <span>Learn More</span>}
      </div>
    </a>
  );
}

export default function SpotlightSection() {
  return (
    <Container id="51ded95" className="spotlight-card-sec" boxed parent animation="fadeIn">
      <Container id="781bdd22">
        <Heading id="51dc1fb">Rukmani Auto Updates</Heading>
      </Container>

      <Container id="7422bc62" className="spotlightshape spot-card-1-wrap">
        <Widget id="4d5b8371" type="html">
          <SpotCard n={1} label="Special Offers" title="Exclusive Deals & Promotions" href="/enquiry" readMore />
        </Widget>
      </Container>

      <Container id="633cb052">
        <Container id="24471041" className="spot-card-2-wrap" boxed>
          <Widget id="1f444599" type="html">
            <SpotCard n={2} label="Test Drive" title="Experience Our Vehicles" href="/book-test-drive" />
          </Widget>
        </Container>
        <Container id="637ca36e" className="spot-card-3-wrap" boxed>
          <Widget id="71dbc0e2" type="html">
            <SpotCard n={3} label="Service" title="Professional After-Sales Support" href="/service" />
          </Widget>
        </Container>
      </Container>
    </Container>
  );
}
