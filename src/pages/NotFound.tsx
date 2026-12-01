import { Link } from 'react-router-dom';
import Navigation from '../components/feature/Navigation';
import Footer from '../components/feature/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-mist">
      <Navigation />
      <main className="container-page py-24 md:py-32">
        <p className="font-display text-[5rem] leading-none text-wine">404</p>
        <h1 className="mt-6 text-[2.5rem]">This page has not been generated</h1>
        <p className="mt-4 text-lg text-brown/70">Tell me what you would like on this page</p>
        <Link to="/" className="btn-gilt mt-10">
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
