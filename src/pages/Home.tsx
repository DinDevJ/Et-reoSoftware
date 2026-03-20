import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Catalog from '../components/Catalog';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="bg-bgMain text-main font-sans">
      <Navbar />
      <Hero />
      <Catalog />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;