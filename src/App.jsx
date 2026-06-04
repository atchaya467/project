import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureSplit from './components/FeatureSplit';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 50
    });
    // Refresh AOS to ensure elements are calculated correctly on load
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, []);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <FeatureSplit />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
