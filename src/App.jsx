import Navbar from "./components/Nav";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Section from "./components/Section";
import HeroSlider from "./components/HeroSlider";
import ClientsSection from "./components/ClientSection";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <HeroSlider></HeroSlider>
      <Section></Section>
      <div className="">
        <h1>our services</h1>
      </div>
        <div className="row g-4">
          <Card></Card>
          <Card></Card>
          <Card></Card>
        </div>
        <ClientsSection></ClientsSection>
      <Footer />
    </div>
  );
}

export default App;
