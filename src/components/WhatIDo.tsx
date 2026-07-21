import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./styles/WhatIDo.css";

const DashboardCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for 3D tilt
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // For Radial Light
    ref.current.style.setProperty("--mouse-x", `${mouseX}px`);
    ref.current.style.setProperty("--mouse-y", `${mouseY}px`);

    // For 3D Tilt
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={`dash-card-wrapper ${className}`}>
      <motion.div
        ref={ref}
        className="dash-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const HarvardPanel = () => {
  return (
    <DashboardCard>
      <div className="status-header">
        <div className="status-pill">
          <span className="status-dot research"></span>
          In Progress
        </div>
      </div>
      
      <div>
        <h3 className="card-title">Harvard CS50x</h3>
        <p className="card-subtitle">Introduction to Computer Science</p>
      </div>

      <div className="learning-content" style={{ marginTop: "24px" }}>
        <div className="learning-header">
          <h4 className="learning-title" style={{ fontSize: "0.95rem" }}>Progress</h4>
          <span className="learning-pct">8%</span>
        </div>
        <div className="progress-bar-bg" style={{ height: "6px", marginBottom: "20px" }}>
          <motion.div 
            className="progress-bar-fill"
            style={{ background: "#F59E0B" }}
            initial={{ width: 0 }}
            whileInView={{ width: "8%" }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          />
        </div>
        
        <p className="card-subtitle" style={{ marginBottom: "12px", color: "#111827", fontWeight: 600 }}>Currently Learning</p>
        <ul className="learning-bullets">
          <li>C Programming</li>
          <li>Algorithms</li>
          <li>Memory Management</li>
          <li>Debugging</li>
          <li>Computational Thinking</li>
        </ul>
      </div>
    </DashboardCard>
  );
};

const EducationPanel = () => {
  return (
    <DashboardCard>
      <div className="status-header">
        <div className="status-pill">
          <span className="status-dot building"></span>
          Active
        </div>
      </div>
      <div>
        <h3 className="card-title">Education</h3>
        <p className="card-subtitle">Academic degrees and programs</p>
      </div>
      
      <div className="timeline-box">
        <motion.div className="timeline-item" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <h5>IIEST Shibpur</h5>
          <p>Undergraduate Student</p>
        </motion.div>
        <motion.div className="timeline-item" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <h5>IIT Madras</h5>
          <p>BS in Data Science and Applications</p>
        </motion.div>
      </div>
    </DashboardCard>
  );
};

const FocusPanel = () => {
  const chips = [
    { label: "AI Agents", status: "building" },
    { label: "Full Stack AI", status: "building" },
    { label: "Machine Learning", status: "research" },
    { label: "Data Science", status: "research" },
    { label: "System Design", status: "learning" },
  ];

  return (
    <DashboardCard>
      <div className="status-header">
        <div className="status-pill">
          <span className="status-dot learning"></span>
          Focus
        </div>
      </div>
      <div>
        <h3 className="card-title">Current Focus</h3>
        <p className="card-subtitle">Active technologies & domains</p>
      </div>
      
      <div className="focus-chips">
        {chips.map((chip, idx) => (
          <motion.div 
            key={idx} 
            className="focus-chip"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <span className={`status-dot ${chip.status}`}></span>
            {chip.label}
          </motion.div>
        ))}
      </div>
    </DashboardCard>
  );
};

const RoadmapPanel = () => {
  const steps = [
    "Complete Harvard CS50",
    "Build more AI products",
    "Contribute to Open Source",
    "Learn Advanced ML",
    "Deploy production-ready AI systems"
  ];

  return (
    <DashboardCard>
      <div className="status-header">
        <div className="status-pill">
          <span className="status-dot" style={{ background: '#D8B4FE', boxShadow: '0 0 8px #D8B4FE' }}></span>
          Roadmap
        </div>
      </div>
      <div>
        <h3 className="card-title">What's Next</h3>
        <p className="card-subtitle">Upcoming milestones</p>
      </div>
      
      <div className="roadmap-box">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx} 
            className="roadmap-step"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (idx * 0.1) }}
          >
            <motion.div className="step-dot" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: idx * 0.4 }} />
            {step}
          </motion.div>
        ))}
      </div>
    </DashboardCard>
  );
};

const WhatIDo = () => {
  return (
    <div className="dashboard-section" id="skills">
      {/* Blueprint Grid Background */}
      <div className="dashboard-bg"></div>
      
      {/* Animated Floating Nodes */}
      <div className="bg-node" style={{ top: "10%", left: "15%" }}></div>
      <div className="bg-node" style={{ top: "40%", right: "20%", animationDelay: "1s" }}></div>
      <div className="bg-node" style={{ bottom: "20%", left: "30%", animationDelay: "2s" }}></div>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Current Learning</h2>
          <p>What I'm studying, building, and exploring every day.</p>
        </div>
        
        <div className="dashboard-grid">
          <HarvardPanel />
          <EducationPanel />
          <FocusPanel />
          <RoadmapPanel />
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
