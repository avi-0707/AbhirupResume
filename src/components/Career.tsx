import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./styles/Career.css";

const DashboardCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    ref.current.style.setProperty("--mouse-x", `${mouseX}px`);
    ref.current.style.setProperty("--mouse-y", `${mouseY}px`);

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

const Career = () => {
  return (
    <div className="milestones-section" id="achievements">
      <div className="milestones-header">
        <h2>Milestones</h2>
        <p>Key moments that shaped my journey as an AI developer.</p>
      </div>

      <div className="milestones-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <DashboardCard>
            <div className="milestone-icon">🏆</div>
            <h3 className="card-title">Top 2% – PromptWars AI Challenge</h3>
            <p className="card-subtitle" style={{ color: "#4B5563", lineHeight: 1.6, marginTop: "12px" }}>
              Ranked <span className="accent-text">646</span> among <span className="accent-text">42,404+</span> participants, placing in the <span className="accent-text">Top 2%</span> while solving real-world AI prompting challenges.
            </p>
          </DashboardCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <DashboardCard>
            <div className="milestone-icon">🎓</div>
            <h3 className="card-title">Google & Microsoft AI Certifications</h3>
            <p className="card-subtitle" style={{ color: "#4B5563", lineHeight: 1.6, marginTop: "12px" }}>
              Completed AI learning programs focused on generative AI, machine learning fundamentals, and modern AI application development.
            </p>
          </DashboardCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <DashboardCard>
            <div className="milestone-icon">🚀</div>
            <h3 className="card-title">AI Products Built</h3>
            <p className="card-subtitle" style={{ color: "#4B5563", lineHeight: 1.6, marginTop: "12px" }}>
              Designed and developed AI-powered applications including ArenaMind AI, full-stack AI workflows, and intelligent automation systems using modern LLMs.
            </p>
          </DashboardCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <DashboardCard>
            <div className="milestone-icon">💻</div>
            <h3 className="card-title">Full-Stack AI Development</h3>
            <p className="card-subtitle" style={{ color: "#4B5563", lineHeight: 1.6, marginTop: "12px" }}>
              Building scalable AI applications with React, FastAPI, Python, OpenAI APIs, and modern deployment workflows while continuously improving software engineering skills.
            </p>
          </DashboardCard>
        </motion.div>
      </div>
    </div>
  );
};

export default Career;
