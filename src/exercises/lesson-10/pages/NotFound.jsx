import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const { pathname } = useLocation();
  const base = `http://localhost:5174/lessons/lesson-10`;

  return (
    <section>
      <h2>404: Not Found</h2>
      <p>
        Could not find path <strong>"{pathname}"</strong>.{' '}
      </p>
      <div style={{ marginTop: 12 }}>
        <Link to={`${base}/`}>Go Home</Link>
      </div>
    </section>
  );
}
