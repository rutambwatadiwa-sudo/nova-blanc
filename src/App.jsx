import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Showcase from "./components/Showcase";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import FloatingLeaves from "./components/FloatingLeaves";

function App() {
  return (
    <>
      <FloatingLeaves />
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;