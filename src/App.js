import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import PortfolioNavbar from "./components/PortfolioNavbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";


import Blog from "./components/Blog";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import IndustrialProjects from "./components/IndustrialProjects";

function App() {
  return (
    <>
      <PortfolioNavbar />
      <Hero />
      <About />
     <Services/>
     <Portfolio/>
     <IndustrialProjects/>
   
     <Blog/>
     <Skills/>
     <Contact/>
     <Footer/>
    </>
  );
}

export default App;

