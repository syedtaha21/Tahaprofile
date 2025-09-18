// src/components/Skills.js
import React from "react";
import { motion } from "framer-motion";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const skills = [
  { name: "HTML", value: 99, color: "#E44D26" },
  { name: "CSS", value: 95, color: "#264DE4" },
  { name: "Bootstrap", value: 91, color: "#563d7c" },
  { name: "Tailwind CSS", value: 87, color: "#06B6D4" },
  { name: "JavaScript", value: 85, color: "#F0DB4F" },
  { name: "PHP", value: 80, color: "#8993be" },
  { name: "React.js", value: 89, color: "#61DBFB" },
  { name: "Node.js", value: 85, color: "#68A063" },
  { name: "MongoDB", value: 82, color: "#4DB33D" },
  { name: "Express.js", value: 81, color: "#000000" },

];

const Skills = () => {
  return (
    <section className="py-5 bg-light" id="skills">
      <div className="container">
        <h2 className="text-center mb-4">My Skills</h2>
        <div className="row g-4">
          {skills.map((skill, index) => (
            <div className="col-6 col-md-3" key={index}>
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Circle Progress */}
                <div style={{ width: 120, height: 120, margin: "0 auto" }}>
                  <CircularProgressbar
                    value={skill.value}
                    text={`${skill.value}%`}
                    styles={buildStyles({
                      pathColor: skill.color,
                      textColor: "#333",
                      trailColor: "#eee",
                      textSize: "16px",
                    })}
                  />
                </div>

                {/* Skill Name */}
                <h5 className="mt-3">{skill.name}</h5>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
