import { useState } from "react";
import "@/App.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GPUMarketplace from "@/components/GPUMarketplace";
import JobSubmission from "@/components/JobSubmission";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <GPUMarketplace />
      <JobSubmission />
      <Footer />
    </div>
  );
}

export default App;
