import { vehicleStrip, stats } from '../data/home.js';
import { Container, Widget, Heading, ThemeButton } from './Elementor.jsx';
import Counter from './Counter.jsx';

const statIds = ['10a3a560', '6ff891e5', '4e45c413', '518910ea'];

export default function AboutSection() {
  return (
    <Container id="578aa51e" className="home-about-sec" boxed parent>
      <Heading id="3c71ff28" animation="fadeInDown">
        Rukmani Auto
      </Heading>

      <Heading id="7cce90d1" tag="h3" className="elementor-widget__width-initial nobr" animation="fadeInUp" delay={500}>
        Authorised Force Motors Dealer <br />
        In Bhawanipatna, Kalahandi
      </Heading>

      <Widget id="3407e99d" type="text-editor" className="elementor-widget__width-initial" animation="fadeInUp" delay={500}>
        Rukmani Auto is a trusted, authorised Force Motors dealership in Bhawanipatna, Kalahandi, Odisha. We are committed
        to providing premium vehicles, exceptional customer service, and comprehensive after-sales support.
        <br /> Our team is dedicated to making quality commercial vehicles accessible and ensuring customer satisfaction
        across the region.
      </Widget>

      <Widget
        id="87a8494"
        type="text-editor"
        className="elementor-widget__width-initial elementor-hidden-tablet elementor-hidden-mobile"
        animation="fadeInUp"
        delay={500}
      >
        <p>
          We offer a complete range of Force Motors vehicles including Urbania, Traveller, Trax, and Monobus with professional
          sales, service, and support to meet the transportation needs of our customers.
        </p>
      </Widget>

      <Widget id="61d96faa" type="html" animation="fadeInUp" delay={1500}>
        <ThemeButton href="/about">Learn More</ThemeButton>
      </Widget>

      <Widget id="17112615" type="html">
        <img src={vehicleStrip.mobile} className="mob-vehicle-strip" alt="" />
        <ul className="abt-vehicle-list" style={{ maxWidth: 1130, margin: '0 auto' }}>
          {vehicleStrip.items.map((item) => (
            <li key={item.image}>
              <img
                src={item.image}
                alt="vehicle"
                data-aos={item.aos}
                data-aos-delay={item.delay}
                data-aos-duration="1000"
              />
            </li>
          ))}
        </ul>
      </Widget>

      <Container id="d4490ca" className="statsgrid" boxed grid>
        {stats.map((stat, i) => (
          <Widget key={stat.title} id={statIds[i]} type="counter" className="homestats">
            <Counter title={stat.title} to={stat.to} suffix={stat.suffix} />
          </Widget>
        ))}
      </Container>
    </Container>
  );
}
