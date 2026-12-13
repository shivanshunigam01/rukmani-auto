import { Link } from 'react-router-dom';
import { Container, Widget, Heading, ThemeButton } from '../components/Elementor.jsx';

export default function NotFoundPage() {
  return (
    <Container className="not-found-page" boxed parent style={{ textAlign: 'center', paddingTop: '60px', paddingBottom: '60px' }}>
      <Heading style={{ fontSize: '72px', margin: '20px 0' }}>404</Heading>

      <Widget type="text-editor">
        <h2>Page Not Found</h2>
        <p>
          Sorry, the page you're looking for doesn't exist or has been moved.
          Let us help you find what you need.
        </p>
      </Widget>

      <div style={{ marginTop: '40px', display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <ThemeButton as={Link} to="/">Go to Home</ThemeButton>
        <ThemeButton as={Link} to="/vehicles">Browse Vehicles</ThemeButton>
        <ThemeButton as={Link} to="/contact">Contact Us</ThemeButton>
      </div>

      <Widget type="text-editor" style={{ marginTop: '50px' }}>
        <h3>Need Help?</h3>
        <p>
          If you can't find what you're looking for, please <Link to="/contact">contact us</Link> and we'll be happy to assist you.
        </p>
      </Widget>
    </Container>
  );
}
