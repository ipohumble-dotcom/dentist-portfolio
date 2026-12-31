import { useState } from "react";
import About from "./components/About";
import Booking from "./components/Booking";
import Connect from "./components/Connect";
import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import { SERVICES } from "./config";

export default function App() {
  const [service, setService] = useState<string>(SERVICES[0].title);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="overflow-hidden py-2">
          <Marquee />
        </div>
        <Services onPick={setService} />
        <About />
        <Booking service={service} onService={setService} />
        <Connect />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
