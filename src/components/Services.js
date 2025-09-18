import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";

import uiuxImg from "../uploads/uiux.jpeg";
import webdev from "../uploads/webdev.jpeg";
import responsive from "../uploads/responsive.jpg";
import ecommerce from "../uploads/ecommerce.jpeg";
import webdesign from "../uploads/webdesign.jpg";
import backend from "../uploads/backend.jpeg";

const services = [
  {
    img: webdesign,
    title: "Web Design",
    desc: "Creative and modern web design solutions tailored to your brand."
  },
  {
    img: responsive,
    title: "Responsive Design",
    desc: "Mobile-friendly layouts that adapt perfectly to all devices."
  },
  {
    img: webdev,
    title: "Web Development",
    desc: "Clean, optimized, and scalable code for high-performing websites."
  },
  {
    img: uiuxImg,
    title: "UI/UX Design",
    desc: "Attractive interfaces with smooth user experience for better engagement."
  },
  {
    img: ecommerce,
    title: "E-Commerce",
    desc: "Feature-rich online stores with secure payment integration."
  },
  {
    img: backend,
    title: "Backend Development",
    desc: "Robust server-side solutions for your web applications."
  }
];

function Services() {
  return (
    <section
      id="services"
      className="py-5"
      style={{ background: "linear-gradient(135deg,#f9fafc,#eef2f7)" }}
    >
      <Container>
        <motion.h2
          className="text-center mb-5 fw-bold"
          style={{ color: "#1E293B", fontSize: "2.3rem" }}
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Services
        </motion.h2>

        <Row className="g-4">
          {services.map((service, index) => (
            <Col md={4} sm={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="service-card-glass"
              >
                <div className="service-img">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="service-image"
                  />
                </div>
                <div className="service-text">
                  <h5 className="fw-bold">{service.title}</h5>
                  <p>{service.desc}</p>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      <style>
        {`
          .service-card-glass {
            background: #fff;
            border-radius: 20px;
            overflow: hidden; /* image card ke andar chipki rahe */
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
            transition: all 0.4s ease;
            min-height: 350px;
            display: flex;
            flex-direction: column;
          }

          .service-card-glass:hover {
            transform: translateY(-8px) scale(1.05);
            box-shadow: 0 12px 30px rgba(0,0,0,0.2);
          }

          .service-img {
            width: 100%;
            height: 300px; /* fixed height image ke liye */
          }

          .service-image {
            width: 100%;
            height: 100%;
            object-fit: cover; /* image card ke hisaab se crop ho */
            display: block;
          }

          .service-text {
            padding: 20px;
            text-align: center;
          }

          .service-card-glass h5 {
            margin-top: 10px;
            color: #1E293B;
          }

          .service-card-glass p {
            font-size: 0.95rem;
            color: #6B7280;
            margin-top: 8px;
          }
        `}
      </style>
    </section>
  );
}

export default Services;
