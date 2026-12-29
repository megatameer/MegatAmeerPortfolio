import { Link } from 'react-router';
import Container from '../components/ui/Container.jsx';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <Container className={styles.page}>
      <p className={styles.kicker}>ERROR / 404</p>
      <h1>Page not found.</h1>
      <p>The requested page is not part of this archive.</p>
      <Link to="/">Return to the homepage ↗</Link>
    </Container>
  );
}
