import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./styles/AIToolbox.css";

import openaiIcon from "../assets/logos/openai.svg";
import geminiIcon from "../assets/logos/gemini.svg";
import tensorflowIcon from "../assets/logos/tensorflow.svg";
import pytorchIcon from "../assets/logos/pytorch.svg";
import reactIcon from "../assets/logos/react.svg";
import nextjsIcon from "../assets/logos/nextjs.svg";
import tailwindIcon from "../assets/logos/tailwindcss.svg";
import fastapiIcon from "../assets/logos/fastapi.svg";
import nodejsIcon from "../assets/logos/nodejs.svg";
import mongodbIcon from "../assets/logos/mongodb.svg";
import firebaseIcon from "../assets/logos/firebase.svg";
import gitIcon from "../assets/logos/git.svg";
import dockerIcon from "../assets/logos/docker.svg";
import vscodeIcon from "../assets/logos/vscode.svg";
import googlecloudIcon from "../assets/logos/googlecloud.svg";
import vercelIcon from "../assets/logos/vercel.svg";
import flutterIcon from "../assets/logos/flutter.svg";
import kerasIcon from "../assets/logos/keras.svg";

const techCategories = [
  {
    title: "🧠 AI Intelligence",
    chips: [
      { name: "OpenAI", desc: "Large Language Models", icon: openaiIcon },
      { name: "Gemini", desc: "Generative AI", icon: geminiIcon },
      { name: "TensorFlow", desc: "Deep Learning", icon: tensorflowIcon },
      { name: "PyTorch", desc: "Neural Networks", icon: pytorchIcon }
    ]
  },
  {
    title: "⚡ Modern Frontend",
    chips: [
      { name: "React", desc: "Modern UI Library", icon: reactIcon },
      { name: "Next.js", desc: "React Framework", icon: nextjsIcon },
      { name: "Tailwind CSS", desc: "Utility-first CSS", icon: tailwindIcon }
    ]
  },
  {
    title: "🛠 Backend",
    chips: [
      { name: "FastAPI", desc: "Backend APIs", icon: fastapiIcon },
      { name: "Node.js", desc: "Runtime Environment", icon: nodejsIcon }
    ]
  },
  {
    title: "🗄 Databases",
    chips: [
      { name: "MongoDB", desc: "NoSQL DB", icon: mongodbIcon },
      { name: "Firebase", desc: "BaaS Platform", icon: firebaseIcon }
    ]
  },
  {
    title: "🔧 Developer Tools",
    chips: [
      { name: "Git", desc: "Version Control", icon: gitIcon },
      { name: "Docker", desc: "Containerization", icon: dockerIcon },
      { name: "VS Code", desc: "Code Editor", icon: vscodeIcon }
    ]
  },
  {
    title: "☁ Cloud",
    chips: [
      { name: "Google Cloud", desc: "Cloud Infrastructure", icon: googlecloudIcon },
      { name: "Vercel", desc: "Frontend Hosting", icon: vercelIcon }
    ]
  },
  {
    title: "📚 Currently Learning",
    chips: [
      { name: "Flutter", desc: "Cross-platform Mobile", icon: flutterIcon },
      { name: "Advanced Machine Learning", desc: "Advanced Models", icon: kerasIcon }
    ]
  }
];

const MagneticChip = React.memo(({ chip }: { chip: { name: string; desc: string; icon: string } }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    x.set(distanceX * 0.2);
    y.set(distanceY * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="tech-chip"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ y: [0, -5, 0] }}
      transition={{ 
        y: {
          duration: 3 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random() * 2
        }
      }}
      whileHover={{ scale: 1.06 }}
      style={{ x: springX, y: springY }}
    >
      <img src={chip.icon} alt={chip.name} className="chip-logo" loading="lazy" />
      <div className="chip-content">
        <span className="chip-name">{chip.name}</span>
        <span className="chip-desc">{chip.desc}</span>
      </div>
    </motion.div>
  );
});

const TechStack = React.memo(() => {
  return (
    <div className="toolbox-section" id="techstack">
      {/* Animated Gradient Mesh */}
      <div className="toolbox-mesh">
        <div className="mesh-blob beige" />
        <div className="mesh-blob blue" />
        <div className="mesh-blob lavender" />
      </div>

      <div className="toolbox-container section-container">
        {/* Left Side */}
        <div className="toolbox-left">
          <h2>Technologies Behind My Work</h2>
          <p>The tools and technologies I use to build AI-powered products, modern web applications, and scalable software.</p>
          <a href="#work" className="toolbox-btn" data-cursor="disable">
            View Projects
          </a>
          <div className="toolbox-stats">
            <div className="toolbox-stat-item">
              <span className="stat-dot" style={{ background: '#A5D8FF' }}></span>
              25+ Technologies
            </div>
            <div className="toolbox-stat-item">
              <span className="stat-dot" style={{ background: '#D8B4FE' }}></span>
              AI • Full Stack
            </div>
            <div className="toolbox-stat-item">
              <span className="stat-dot" style={{ background: '#6EC1E4' }}></span>
              Currently Learning Daily
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="toolbox-right">
          {techCategories.map((category, idx) => (
            <div key={idx} className="tech-category">
              <h3>{category.title}</h3>
              <div className="tech-grid">
                {category.chips.map((chip, cIdx) => (
                  <MagneticChip key={cIdx} chip={chip} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default TechStack;
