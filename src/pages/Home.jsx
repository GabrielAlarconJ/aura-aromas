import Hero from '../components/Hero';
import Products from '../components/Products';
import Value from '../components/Value';
import CorporateCTA from '../components/CorporateCTA';

export default function Home({ setPage }) {
  return (
    <div className="home-page fade-in">
      <Hero />
      <Products setPage={setPage} />
      <Value />
      <CorporateCTA setPage={setPage} />
    </div>
  );
}
