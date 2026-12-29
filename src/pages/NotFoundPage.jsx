import { Link } from 'react-router';
import Container from '../components/ui/Container.jsx';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <Container className={styles.page}>
      <p className={styles.kicker}>OOPS / 404</p>
      <h1>This page got lost.</h1>
      <p>That page isn't part of my portfolio. Let's head back home.</p>
      <Link to="/">Back to homepage ↗</Link>
    </Container>
  );
}
