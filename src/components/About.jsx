import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about">
      <motion.h2 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        About Me
      </motion.h2>
      <p>
        I’m passionate about building clean, modern web experiences with smooth animations and thoughtful design.
      </p>

      {/* Current Work */}
      <h3>Current Work</h3>
      <p>
        Working as a Data Security Engineer at <strong>Providence Global Center</strong>, defining strong security measures for Data Exfiltration over the Cloud and Endpoint Channels.
      </p>

      {/* Work Experience Tree */}
      <h3>Work Experience</h3>
      <div className="timeline">
        <div className="timeline-item">
          <strong>2024 July - Present</strong> → Data Security Engineer @Providence Global Center
        </div>
        <div className="timeline-item">
          <strong>2024 Jan - 2024 June</strong> → Data Security Engineer (Leap Intern) @Providence Global Center
        </div>
        <div className="timeline-item">
          <strong>2023 Jun - 2023 Jul</strong> → IAM Engineer (Summer Intern) @Providence Global Center
        </div>
      </div>

      {/* Skills Cloud */}
      <h3>Skills</h3>
      <div className="skills-cloud">
        <span className="skill-badge">HTML,CSS,JS,TS</span>
        <span className="skill-badge">ReactJS</span>
        <span className="skill-badge">NodeJS</span>
        <span className="skill-badge">CyberSecurity</span>
        <span className="skill-badge">Machine Learning</span>
        <span className="skill-badge">Azure</span>
        <span className="skill-badge">Git</span>
      </div>
    </section>
  );
}
