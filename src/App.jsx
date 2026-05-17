import Header from "./components/Header";
import Hero from "./components/Hero";
import ValueProps from "./components/ValueProps";
import Services from "./components/Services";
import About from "./components/About";
import StatsBanner from "./components/StatsBanner";
import ReliableSolutions from "./components/ReliableSolutions";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <ValueProps />
        <Services />
        <About />
        <StatsBanner />
        <ReliableSolutions />
        <Team />
        <Contact />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
