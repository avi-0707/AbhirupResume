import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiFileText } from "react-icons/fi";
import "./styles/Contact.css";
import logoImg from "../assets/logo/logo.png";

const Contact = () => {
  return (
    <div className="contact-section" id="contact">
      {/* Background Mesh */}
      <div className="contact-bg-mesh">
        <div className="contact-blob beige" />
        <div className="contact-blob lavender" />
      </div>

      <div className="contact-container">
        <motion.div 
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img src={logoImg} alt="Abhirup De Logo" className="contact-logo" />

          <h2 className="contact-heading">
            Let's Build Something <span>Meaningful</span> Together.
          </h2>

          <p className="contact-desc">
            I'm always excited to collaborate on AI products, full-stack applications, research, and innovative ideas.
            Whether it's an internship, open-source contribution, startup idea, or simply a conversation about technology—I'd love to connect.
          </p>

          <div className="contact-cta-group">
            <a 
              href="mailto:deabhirup68@gmail.com" 
              className="contact-btn primary"
              data-cursor="disable"
            >
              <FiMail /> Get In Touch
            </a>
            <a 
              href="#" 
              className="contact-btn secondary"
              data-cursor="disable"
            >
              <FiFileText /> View Resume
            </a>
          </div>

          <div className="contact-socials">
            <a 
              href="https://github.com/avi-0707" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn"
              data-cursor="disable"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/abhirup-de-2840783b5/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn"
              data-cursor="disable"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a 
              href="mailto:deabhirup68@gmail.com" 
              className="social-icon-btn"
              data-cursor="disable"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </div>
        </motion.div>

        <div className="contact-footer">
          <p>© 2026 Abhirup De</p>
          <p className="footer-subtext">Built with curiosity, coffee, and countless late-night debugging sessions.</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
