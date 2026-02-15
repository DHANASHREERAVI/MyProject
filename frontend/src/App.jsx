import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import CertificateUpload from "./components/CertificateUpload";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Hero />

        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <Features />
          </div>
        </section>

        {/* Certificate upload section */}
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-6">
            <CertificateUpload />
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}
