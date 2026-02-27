/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-text-primary selection:bg-secondary/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Team />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
