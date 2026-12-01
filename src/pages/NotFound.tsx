import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFound() {
  useDocumentMeta({ title: 'Page not found' });
  return (
    <section className="page-header shell not-found">
      <h1 className="display">Page not found</h1>
      <p className="lede">This link no longer works. You can start again from my homepage.</p>
      <Link to="/" className="btn">
        Back to home
      </Link>
    </section>
  );
}
