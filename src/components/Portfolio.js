import React, { useState } from "react";
import { Container, Card, Modal } from "react-bootstrap";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react"; // modern play icon

// ✅ Imports
import gympic from "../uploads/gympic.PNG";
import gymvideo from "../uploads/gymvideo.mp4";
import netflix from "../uploads/netflix.jpg";
import netflix1 from "../uploads/netflix1.mp4";
import FYP1 from "../uploads/FYP1.PNG";
import fyp from "../uploads/fyp.mp4";
import shop2 from "../uploads/shop2.PNG";
import shop from "../uploads/shop.mp4";
import music1 from "../uploads/music1.jpg";
import music2 from "../uploads/music2.mp4";
import weathervideo from "../uploads/weathervideo.mp4";
import Weather from "../uploads/Weather.PNG";

// ✅ Project Data
const projects = [
  {
    title: "EmpyExpert",
    desc: "AI Based Diagnostic system for Empyema detection from chest X-Rays.",
    img: FYP1,
    video: fyp,
  },
  {
    title: "Netflix Clone",
    desc: "A responsive Netflix clone using HTML, CSS, JS & media queries.",
    img: netflix,
    video: netflix1,
  },
  {
    title: "GYM Website",
    desc: "A modern GYM website with stylish UI/UX design.",
    img: gympic,
    video: gymvideo,
  },
  {
    title: "Shop Website",
    desc: "A modern Shop website with stylish UI/UX design.",
    img: shop2,
    video: shop,
  },
  {
    title: "Weather App",
    desc: "A Weather App developed using React Js which shows current weather of countries and cities with their current time using weather API and TimeZoneDB API.",
    img: Weather,
    video: weathervideo,
  },
];

function Portfolio() {
  const [show, setShow] = useState(false);
  const [activeVideo, setActiveVideo] = useState("");

  const handleShow = (video) => {
    setActiveVideo(video);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setActiveVideo("");
  };

  return (
    <section id="portfolio" className="py-5" style={{ background: "#f9fafc" }}>
      <Container>
        <motion.h2
          className="text-center mb-5 fw-bold"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Works
        </motion.h2>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="shadow-sm border-0 portfolio-card h-100">
                <div className="portfolio-img-wrapper">
                  <Card.Img
                    src={project.img}
                    alt={project.title}
                    className="portfolio-img"
                  />
                  <div
                    className="portfolio-overlay"
                    onClick={() => handleShow(project.video)}
                  >
                    <PlayCircle size={60} color="#fff" />
                  </div>
                </div>
                <Card.Body className="d-flex flex-column text-center">
                  <Card.Title className="mb-2">{project.title}</Card.Title>
                  <Card.Text className="flex-grow-1">{project.desc}</Card.Text>
                </Card.Body>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* ✅ Video Modal */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Body className="p-0">
          {activeVideo && (
            <video
              src={activeVideo}
              controls
              autoPlay
              style={{ width: "100%", borderRadius: "10px" }}
            />
          )}
        </Modal.Body>
      </Modal>

      {/* ✅ CSS */}
      <style>
        {`
          .portfolio-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
          }

          .portfolio-card {
            border-radius: 15px;
            overflow: hidden;
            transition: all 0.4s ease;
            background: #fff;
            height: 100%; /* ✅ Ensures equal height */
          }

          .portfolio-card:hover {
            box-shadow: 0 12px 30px rgba(0,0,0,0.15);
            transform: translateY(-6px);
          }

          .portfolio-img-wrapper {
            position: relative;
            overflow: hidden;
            height: 220px; /* ✅ Fixed image height */
          }

          .portfolio-img {
            width: 100%;
            height: 100%;
            object-fit: contain; /* ✅ Image inside container */
            background: #f1f1f1;
            padding: 10px;
            transition: transform 0.5s ease;
          }

          .portfolio-card:hover .portfolio-img {
            transform: scale(1.02);
          }

          .portfolio-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.4s ease;
            cursor: pointer;
          }

          .portfolio-img-wrapper:hover .portfolio-overlay {
            opacity: 1;
          }
        `}
      </style>
    </section>
  );
}

export default Portfolio;
