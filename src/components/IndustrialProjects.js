// src/components/IndustrialProjects.js
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";

const industrialProjects = [
  {
    title: "E-Commerce Website with Face Recognition System",
    desc: "Developed a full-scale E-Commerce website with a face recognition system for user authentication and personalized shopping experiences. It uses SMTP protocol for reset password functionality and also uses Captcha for security purposes.",
    tech: "HTML, CSS, Bootstrap, JavaScript,PHP, SQL, Python",
  },
  {
    title: "Online Tool Management System",
    desc: "Developed a web application for accessing and managing industrial tools and equipment. Implemented user authentication and role-based access control. It uses a custom chrome extension that fetches the tool cookies from database and opens the logged-in account of the user. The user downloads the extension from a button and uses the system smoothly. Now it is live on Hostinger.",
    tech: "HTML, CSS, Bootstrap, JavaScript,PHP, SQL",
  },
  {
    title: "Course Offering Platform",
    desc: "Developed a web application for accessing and managing course offerings.Students fills the enrollment form and get the access of the requested code. The web Aplication offers different computer languahes with certificates at the end of the course",
    tech: "HTML, CSS, Bootstrap, JavaScript, PHP, SQL",
  },
];

function IndustrialProjects() {
  return (
    <section
      id="industrial-projects"
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
      }}
    >
      <Container>
        <motion.h2
          className="text-center mb-5 fw-bold"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Industrial Projects
        </motion.h2>
        <Row className="g-4">
          {industrialProjects.map((project, index) => (
            <Col md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.03 }}
                className="h-100"
              >
                <Card
                  className="shadow-lg border-0 h-100 d-flex flex-column text-center"
                  style={{
                    borderRadius: "20px",
                    background: "rgba(255, 255, 255, 0.85)",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  <Card.Body className="d-flex flex-column">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Card.Title
                        className="fw-bold mb-3"
                        style={{ color: "#0d6efd", minHeight: "60px" }} // ✅ Title equal height
                      >
                        {project.title}
                      </Card.Title>
                    </motion.div>

                    <Card.Text
                      className="flex-grow-1"
                      style={{ fontSize: "0.95rem", color: "black" }}
                    >
                      {project.desc}
                    </Card.Text>

                    <motion.p
                      className="mt-3"
                      style={{
                        fontSize: "0.9rem",
                        color: "#6c757d",
                        fontWeight:"bold",
                        background: "#f1f3f5",
                        padding: "8px 12px",
                        borderRadius: "12px",
                        display: "inline-block",
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <strong>Tech Used:</strong> {project.tech}
                    </motion.p>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ✅ CSS inside component */}
      <style>
        {`
          #industrial-projects .card {
            min-height: 320px; /* ✅ Ensures equal height */
          }
        `}
      </style>
    </section>
  );
}

export default IndustrialProjects;
