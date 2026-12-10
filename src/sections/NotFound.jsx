import { FiArrowLeft } from 'react-icons/fi';
import Layout from '../components/Layout';

export default function NotFound() {
  return <Layout isHome={false}>
    <div className="container standalone">
      <h1>Page not found</h1>
      <p>The page you’re looking for may have moved.</p>
      <a className="button primary" href={import.meta.env.BASE_URL}><FiArrowLeft aria-hidden="true" />Back to home</a>
    </div>
  </Layout>;
}
