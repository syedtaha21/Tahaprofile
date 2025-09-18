// src/components/Hero.js
import { Container, Row, Col, Button } from "react-bootstrap";
import tah from "../uploads/tah.png";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function Hero() {
  const skills = [
    "MERN Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "PHP Developer",
    "API Integration Specialist",
    "AI Integration",
    "Voiceover Video Editor",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % skills.length);
    }, 1800); // 1.8 second interval
    return () => clearInterval(id);
  }, [skills.length]);

  return (
    <section
      className="hero-section d-flex align-items-center"
      style={{ height: "100vh", background: "#F0F4F8" }}
    >
      <Container>
        <Row className="align-items-center text-center text-md-start">
          {/* Left Side - Text */}
          <Col md={6}>
            <h1 className="fw-bold" style={{ color: "#1E293B", fontSize: "40px", marginBottom:"20px" }}>
              Hi! I am <br /> SYED TAHA
            </h1>

            {/* Rotating Skills */}
            <div
              style={{
                minHeight: "1.6em",
                color: "#1E293B",
                fontSize: "1.4rem",
                fontWeight: 700,
                lineHeight: 1.3,
              }}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{ display: "inline-block", whiteSpace: "nowrap" }}
                >
                  {skills[index]}
                </motion.span>
              </AnimatePresence>
            </div>

            <Button  onClick={()=> window.open("https://www.linkedin.com/in/syed-taha-59865b1b5/")}
              style={{ backgroundColor: "#3B82F6"}}
              className="mt-3 text-light p-2"
            >
              LinkedIn Profile
            </Button>

             <Button onClick={()=> window.open("https://github.com/syedtaha21")}
              style={{ backgroundColor: "#5c144cff", marginLeft:"20px", borderColor:"#5c144cff" }}
              className="mt-3 text-light p-2"
            >
              Github Account
            </Button>


          </Col>

          {/* Right Side - Image */}
          <Col md={6} className="text-center">
            <img
              src={tah}
              alt="Syed Taha"
              className="img-fluid rounded-circle shadow-lg"
              style={{ maxWidth: "300px" }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
