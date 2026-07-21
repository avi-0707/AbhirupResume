import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="hero-content">
            <div className="hero-badges">
              <span className="hero-badge">IIT Madras BS Student</span>
              <span className="hero-badge">IIEST Shibpur</span>
              <span className="hero-badge">AI Builder</span>
              <span className="hero-badge">Open Source</span>
            </div>
            
            <h1 className="hero-headline">
              Where AI Meets <br />
              <span className="highlight-text">Beautiful Software.</span>
            </h1>
            
            <p className="hero-subtitle">
              Hi, I'm Abhirup. I build AI-powered products that combine intelligent software with seamless user experiences.
            </p>
            
            <div className="hero-buttons">
              <a href="#work" className="btn btn-primary" data-cursor="disable">
                View Projects
              </a>
              <a href="#" className="btn btn-secondary" data-cursor="disable">
                Download Resume
              </a>
              <a href="#contact" className="btn btn-link" data-cursor="disable">
                Contact Me
              </a>
            </div>
          </div>
          
          <div className="floating-particles">
            <div className="particle p1"></div>
            <div className="particle p2"></div>
            <div className="particle p3"></div>
            <div className="particle p4"></div>
            <div className="particle p5"></div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
