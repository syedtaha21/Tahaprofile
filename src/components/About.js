import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import aboutme from "../uploads/anoutme.jpg";
import { FaDownload, FaUser } from "react-icons/fa";

function About() {
  return (
    <motion.section
      id="about"
      className="py-5"
      style={{ backgroundColor: "#F0F4F8" }} // Light Blue-Gray Background
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Profile Image */}
          <Col md={4} className="text-center mb-4 mb-md-0">
            <motion.img
              src={aboutme}
              style={{ width: "300px", height: "300px", borderRadius: "50%" }}
              alt="profile"
              className="img-fluid shadow-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
            />
          </Col>

          {/* About Content */}
          <Col md={8}>
            <motion.h2
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              style={{ color: "#1E293B", fontWeight: "bold" }} // Dark Navy Text
            >
              About Me
            </motion.h2>

            <motion.p
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              style={{ color: "#374151", fontSize: "1.1rem", lineHeight: "1.7" }}
            >
             <p>
  I am a passionate <strong>MERN Stack Web Developer</strong> with strong expertise in 
  building <strong>dynamic, responsive, and user-friendly web applications</strong>. 
  With hands-on experience in <strong>MongoDB, Express.js, React.js, and Node.js</strong>, 
  I specialize in creating scalable solutions that deliver seamless performance and 
  exceptional user experience.
</p>

<p>
  Over the course of my journey, I have worked on diverse projects ranging from 
  <strong>industrial-level applications</strong> like 
  <em>Tool Management Systems, E-Commerce Platforms with Face Recognition, and Course 
  Management Systems</em> to personal and academic projects including 
  <em>Healthcare Management System, Personal Book Library (MERN CRUD), AI-based Diagnostic 
  Systems, and Weather Applications</em>.
</p>

<p>
  I am skilled in integrating <strong>modern technologies</strong> such as 
  <em>REST APIs, JWT authentication, WebSockets, AI/ML models, and secure payment gateways</em>. 
  My focus is on writing <strong>clean, maintainable code</strong>, following industry best 
  practices, and delivering projects that meet both <strong>technical and business goals</strong>.
</p>

<p>
  Beyond coding, I am passionate about <strong>problem-solving, continuous learning, 
  and collaborating in fast-paced environments</strong>. My ultimate aim is to leverage 
  technology to build <strong>innovative solutions</strong> that create real-world impact 
  while growing as a professional in the software industry.
</p>

            </motion.p>

            {/* Buttons Block */}
            <div className="d-flex gap-3 mt-4 flex-wrap">
              {/* Download CV */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                <Button
                  variant="outline-info"
                  className="cv-btn-about d-flex align-items-center justify-content-center"
                  href="/Syed-Taha-cv.pdf"
                  download="Syed-Taha-cv.pdf"
                >
                  <FaDownload className="me-2" /> Download CV
                </Button>
              </motion.div>

              {/* View Profile */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
              
              </motion.div>
            </div>
          </Col>
        </Row>
      </Container>

      <style>
        {`
          .cv-btn-about,
          .profile-btn-about {
            border-radius: 30px;
            font-weight: bold;
            border: 2px solid #3B82F6;
            color: black;
            transition: all 0.3s ease;
            width: 180px;
            height: 45px;
          }

          .cv-btn-about:hover,
          .profile-btn-about:hover {
            background: #3B82F6;
            color: #fff !important;
            box-shadow: 0 0 12px rgba(59,130,246,0.6);
            transform: translateY(-2px);
          }
        `}
      </style>
    </motion.section>
  );
}

export default About;
