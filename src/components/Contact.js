import React from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="py-5"
      style={{ backgroundColor: "#f9fafc" }}
    >
      <Container>
        <motion.h2
          className="text-center mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ color: "#1E293B", fontWeight: "700" }}
        >
          Contact Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card
            className="p-4 shadow-lg border-0 mx-auto"
            style={{
              maxWidth: "650px",
              borderRadius: "20px",
              background: "white",
            }}
          >
            <Form>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label style={{ fontWeight: "600", color: "#334155" }}>
                  Your Name
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter name"
                  className="rounded-pill shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label style={{ fontWeight: "600", color: "#334155" }}>
                  Email address
                </Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  className="rounded-pill shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label style={{ fontWeight: "600", color: "#334155" }}>
                  Message
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Write something..."
                  className="rounded-4 shadow-sm"
                />
              </Form.Group>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  type="submit"
                  className="w-100"
                  style={{
                    background: "#3B82F6",
                    border: "none",
                    borderRadius: "30px",
                    fontWeight: "600",
                    padding: "10px",
                    letterSpacing: "1px",
                  }}
                >
                  Send Message 
                </Button>
              </motion.div>
            </Form>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

export default Contact;
