// src/components/PortfolioNavbar.js
import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import {
  FaUser,
  FaCogs,
  FaBriefcase,

 
  FaBlog,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";

function PortfolioNavbar() {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Navbar
        expand="lg"
        fixed="top"
        style={{
          background: "linear-gradient(90deg, #0D1117, #161B22, #0D1117)",
          height:"70px",
        }}
        variant="dark"
        className="shadow-lg"
      >
        <Container>
          {/* Brand animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Navbar.Brand
              href="#"
              style={{
                fontWeight: "bold",
                letterSpacing: "1px",
                color: "#3B82F6",
              }}
            >
              SYED TAHA
            </Navbar.Brand>
          </motion.div>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              {[
                { href: "#about", icon: <FaUser />, text: "About" },
                { href: "#services", icon: <FaCogs />, text: "Services" },
                { href: "#portfolio", icon: <FaBriefcase />, text: "Portfolio" },
               
              
                { href: "#blog", icon: <FaBlog />, text: "Blog" },
                { href: "#contact", icon: <FaEnvelope />, text: "Contact" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Nav.Link
                    href={item.href}
                    className="d-flex align-items-center nav-link-custom"
                  >
                    {React.cloneElement(item.icon, {
                      size: 14,
                      className: "me-1",
                    })}
                    {item.text}
                  </Nav.Link>
                </motion.div>
              ))}

              {/* Unique Download CV Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="ms-3"
              >
                <Button
                  variant="outline-info"
                  className="cv-btn d-flex align-items-center"
                  href="/Syed-Taha-cv.pdf" // apni CV file ka path
                  download="/Syed-Taha-cv.pdf"
                >
                  <FaDownload className="me-2" /> Download CV
                </Button>
              </motion.div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Extra Styling */}
      <style>
        {`
          .nav-link-custom {
            color: #fff !important;
            font-weight: 500;
            position: relative;
            transition: color 0.3s ease;
          }
          .nav-link-custom:hover {
            color: #3B82F6 !important;
          }
          .nav-link-custom::after {
            content: "";
            position: absolute;
            bottom: -4px;
            left: 0;
            width: 0;
            height: 2px;
            background: #3B82F6;
            transition: width 0.3s ease;
          }
          .nav-link-custom:hover::after {
            width: 100%;
          }

          .cv-btn {
            border-radius: 30px;
            font-weight: bold;
            border: 2px solid #3B82F6;
            color: #fff;
            transition: all 0.3s ease;
          }
          .cv-btn:hover {
            background: #3B82F6;
            color: #fff;
            box-shadow: 0 0 12px rgba(59,130,246,0.6);
          }
        `}
      </style>
    </motion.div>
  );
}

export default PortfolioNavbar;
