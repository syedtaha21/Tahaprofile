// src/components/Footer.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
 
  FaLinkedin,
  FaGithub,
  FaPhone,
  FaMapMarkerAlt,

  FaUser,
  FaCogs,
  FaBriefcase,
  FaBlog,
  FaEnvelope,
  FaHome, // Home icon add kiya
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg, #0D1117, #161B22, #0D1117)",
        color: "#fff",
        padding: "50px 0 20px",
        marginTop: "80px",
      }}
    >
      <Container>
        <Row className="gy-4">
          {/* About Section */}
          <Col md={4}>
            <h5 className="fw-bold mb-3" style={{ color: "#3B82F6" }}>
              SYED TAHA
            </h5>
            <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#d1d5db" }}>
              MERN Stack Developer passionate about building modern,
              user-friendly, and scalable web applications. Let’s collaborate
              and bring your ideas to life!
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4}>
            <h5 className="fw-bold mb-3" style={{ color: "#3B82F6" }}>
              Quick Links
            </h5>
            <ul className="list-unstyled">
              {[
                { text: "Home", icon: <FaHome />, href: "#home" },
                { text: "About Me", icon: <FaUser />, href: "#about" },
                { text: "Services", icon: <FaCogs />, href: "#services" },
                { text: "Portfolio", icon: <FaBriefcase />, href: "#portfolio" },
                { text: "Blog", icon: <FaBlog />, href: "#blog" },
                { text: "Contact", icon: <FaEnvelope />, href: "#contact" },
              ].map((link, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={link.href}
                    className="text-decoration-none footer-link d-flex align-items-center"
                  >
                    <span className="me-2">{link.icon}</span>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={4}>
            <h5 className="fw-bold mb-3" style={{ color: "#3B82F6" }}>
              Contact
            </h5>
            <p className="mb-2">
              <FaEnvelope className="me-2" />{" "}
              <a
                href="mailto:syedtaha200317@gmail.com"
                className="text-decoration-none footer-link"
              >
                syedtaha200317@gmail.com
              </a>
            </p>
            <p className="mb-2">
              <FaPhone className="me-2" />{" "}
              <a
                href="https://wa.me/923231546648"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none footer-link"
              >
                +92 3231546648
              </a>
            </p>
            <p>
              <FaMapMarkerAlt className="me-2" /> Rawalpindi, Pakistan
            </p>
            <div className="d-flex mt-3">
              {[
                
                {
                  icon: <FaLinkedin size={20} />,
                  link: "https://www.linkedin.com/in/syed-taha-59865b1b5/",
                },
              
                {
                  icon: <FaGithub size={20} />,
                  link: "https://github.com/syedtaha21",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="me-3 social-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </Col>
        </Row>

        {/* Bottom Bar */}
        <hr style={{ borderColor: "#fff" }} />
        <div className="text-center">
          <p style={{ fontSize: "14px", margin: 0, color: "#fff" }}>
            © 2025 SYED TAHA. All Rights Reserved.
          </p>
        </div>
      </Container>

      {/* Extra Styling */}
      <style>
        {`
          .footer-link {
            color: #d1d5db;
            font-size: 14px;
            transition: all 0.3s ease;
          }
          .footer-link:hover {
            color: #3B82F6;
            padding-left: 5px;
          }

          .social-icon {
            color: #d1d5db;
            transition: all 0.3s ease;
          }
          .social-icon:hover {
            color: #3B82F6;
            transform: scale(1.2);
          }
        `}
      </style>
    </footer>
  );
}

export default Footer;
