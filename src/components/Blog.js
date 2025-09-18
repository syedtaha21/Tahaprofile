// src/components/Blog.js
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";

// ✅ Portfolio + Industrial Projects Combined
const blogProjects = [
  {
    title: "EmpyExpert",
    desc: "AI Based Diagnostic system for Empyema detection from chest X-Rays.",
    details:
      "While building EmpyExpert, the biggest challenge was handling medical datasets securely and training AI to detect anomalies with high accuracy. We integrated deep learning with a MERN stack system where users upload X-Rays, generate PDF reports, and store them securely. I learned about handling sensitive data, GridFS, and Flask-based AI model integration.",
    tech: "React, Node.js, MongoDB, Flask (Python), AI/ML",
  },
  {
    title: "Netflix Clone",
    desc: "A responsive Netflix clone using HTML, CSS, JS & media queries.",
    details:
      "This was one of my first responsive projects. The challenge was mimicking the Netflix UI, ensuring responsiveness, and smooth hover effects. Through this project, I learned CSS Flexbox, Grid, and responsive design techniques.",
    tech: "HTML, CSS, JavaScript",
  },
  {
    title: "GYM Website",
    desc: "A modern GYM website with stylish UI/UX design.",
    details:
      "The GYM Website was focused on clean UI/UX with animations. The main challenge was creating engaging layouts that attract fitness enthusiasts. I improved my skills in UI/UX design and learned how to use animations effectively.",
    tech: "React, Bootstrap, CSS",
  },
  {
    title: "Shop Website",
    desc: "A modern Shop website with stylish UI/UX design.",
    details:
      "In this project, the challenge was making the UI interactive with product sections and ensuring mobile responsiveness. It helped me understand component-based design better.",
    tech: "React, Bootstrap, CSS",
  },
  {
    title: "Weather App",
    desc: "A Weather App that shows current weather and local time of any city.",
    details:
      "The Weather App required API integration for both weather and timezone data. Handling asynchronous API calls and displaying accurate sunrise/sunset icons was tricky. I learned how to fetch multiple APIs, manage states in React, and dynamically change UI based on real-time conditions.",
    tech: "React.js, OpenWeatherMap API, TimeZoneDB API",
  },
  {
    title: "E-Commerce Website with Face Recognition System",
    desc: "Full-scale E-Commerce platform with AI-based face recognition login.",
    details:
      "The toughest part was integrating face recognition for authentication and handling security with CAPTCHA + SMTP password reset. I learned advanced authentication flows, TensorFlow.js, and secured PHP backend integration.",
    tech: "PHP, SQL, Python, TensorFlow.js, Bootstrap",
  },
  {
    title: "Online Tool Management System",
    desc: "Industrial tool management platform with Custom Chrome extension support.",
    details:
      "This was a live industrial project. The challenge was creating a Chrome extension to auto-fetch cookies and log users into assigned tools. I learned extension development, role-based access, and hosting deployment (Hostinger).",
    tech: "HTML, CSS, JavaScript, PHP, SQL",
  },
  {
    title: "Online Course Offering Platform",
    desc: "Web application for offering courses with student enrollment system.",
    details:
      "The challenge was creating a smooth enrollment flow and auto-generating access codes for students. This project improved my backend skills and database handling in PHP + SQL.",
    tech: "PHP, SQL, Bootstrap, JavaScript",
  },
  {
     title: "Healthcare System",
     
      desc:
        "Designed a healthcare system where patients can manage their complete profiles. Based on their health data, the system provides AI-powered personalized health tips.",
      tech: "HTML, CSS, PHP, SQL, Bootstrap, Javascript",
  },
  {
     title: "Personal Book Library",
     desc: "Developed a personal book library project using MERN stack. Includes full CRUD functionality for managing books (Add, View, Update, Delete).",
     tech: "MERN Stack, Bootstrap,",
  }
];

function Blog() {
  return (
    <section id="blog" className="py-5" style={{ background: "#f9fafc" }}>
      <Container>
        <motion.h2
          className="text-center mb-5 fw-bold"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Blog & Case Studies
        </motion.h2>
        <Row className="g-4">
          {blogProjects.map((project, index) => (
            <Col md={6} lg={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="h-100"
              >
                <Card
                  className="shadow-lg border-0 h-100"
                  style={{
                    borderRadius: "20px",
                    background: "#fff",
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  <Card.Body className="d-flex flex-column">
                    <Card.Title
                      className="fw-bold mb-3"
                      style={{ color: "#0d6efd", minHeight: "60px" }}
                    >
                      {project.title}
                    </Card.Title>
                    <Card.Subtitle
                      className="mb-2"
                      style={{ color: "#6c757d", fontSize: "0.9rem" }}
                    >
                      {project.desc}
                    </Card.Subtitle>
                    <Card.Text
                      className="flex-grow-1"
                      style={{ fontSize: "0.9rem", color: "#495057" }}
                    >
                      {project.details}
                    </Card.Text>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#6c757d",
                        background: "#f1f3f5",
                        padding: "6px 10px",
                        borderRadius: "10px",
                        display: "inline-block",
                        marginBottom: "12px",
                      }}
                    >
                      <strong>Tech Used:</strong> {project.tech}
                    </p>
                   <Button
  variant="outline-primary"
  size="sm"
  onClick={() => window.open("https://www.linkedin.com/in/syed-taha-59865b1b5/recent-activity/all/", "_blank")}
>
  Read More
</Button>

                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Blog;
