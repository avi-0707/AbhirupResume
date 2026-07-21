import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./styles/Work.css";
import { FiExternalLink, FiCheckCircle, FiAward, FiCalendar, FiGlobe, FiLayers, FiX } from "react-icons/fi";

const arenamindModules = import.meta.glob('../assets/projects/arenamind/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
const arenamindImages = Object.values(arenamindModules) as string[];

const agentModules = import.meta.glob('../assets/projects/ai-agent/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
const agentImages = Object.values(agentModules) as string[];

const portfolioModules = import.meta.glob('../assets/projects/portfolio/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
const portfolioImages = Object.values(portfolioModules) as string[];

interface MetadataItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  isHighlight?: boolean;
}

interface CredentialProject {
  name: string;
  category: string;
  image: string;
  metadata: MetadataItem[];
  tools: string[];
  credentialLink: string;
  verifyLink?: string;
}

interface HoverPreviewState {
  index: number;
  image: string;
  title: string;
  top: number;
  left: number;
}

const CREDENTIALS: CredentialProject[] = [
  {
    name: "Gemini Certified",
    category: "Google AI Certification",
    image: arenamindImages[0],
    metadata: [
      { icon: <FiAward />, label: "Issuer", value: "Google" },
      { icon: <FiCalendar />, label: "Issued", value: "2026" },
      { icon: <FiLayers />, label: "Category", value: "Artificial Intelligence" },
      { icon: <FiCheckCircle />, label: "Credential", value: "Professional Certificate" },
    ],
    tools: ["Gemini", "AI", "Prompting"],
    credentialLink: "#",
    verifyLink: "#"
  },
  {
    name: "Certified LLM Security Professional",
    category: "AI Safety & Security",
    image: agentImages[0],
    metadata: [
      { icon: <FiAward />, label: "Issuer", value: "H2S Media" },
      { icon: <FiCalendar />, label: "Issued", value: "2026" },
      { icon: <FiLayers />, label: "Category", value: "LLM Security" },
      { icon: <FiCheckCircle />, label: "Focus", value: "Prompt Injection • AI Safety" },
    ],
    tools: ["LLM Security", "Prompt Injection", "AI Safety"],
    credentialLink: "#"
  },
  {
    name: "PromptWars Global Ranking",
    category: "Prompt Engineering Competition",
    image: portfolioImages[0],
    metadata: [
      { icon: <FiAward />, label: "Achievement", value: "Rank #646 (Top 2%)", isHighlight: true },
      { icon: <FiGlobe />, label: "Participants", value: "42,404+ Engineers", isHighlight: true },
      { icon: <FiLayers />, label: "Competition", value: "Prompt Engineering" },
    ],
    tools: ["LLMs", "Prompt Engineering", "Python"],
    credentialLink: "#",
    verifyLink: "#"
  }
];

const Work = React.memo(() => {
  const [hoverPreview, setHoverPreview] = useState<HoverPreviewState | null>(null);
  const [lightbox, setLightbox] = useState<{ image: string; title: string } | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle ESC key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleMouseEnterCard = useCallback((e: React.MouseEvent<HTMLDivElement>, index: number, image: string, title: string) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const previewWidth = 580;
    const windowWidth = window.innerWidth;
    
    let left = rect.right + 24;
    if (rect.right + previewWidth > windowWidth - 20) {
      left = rect.left - previewWidth - 24;
    }
    
    const top = Math.max(20, Math.min(rect.top, window.innerHeight - 420));

    setHoverPreview({
      index,
      image,
      title,
      top,
      left
    });
  }, []);

  const handleMouseLeaveCard = useCallback(() => {
    hoverTimerRef.current = setTimeout(() => {
      setHoverPreview(null);
    }, 150);
  }, []);

  const handleMouseEnterPreview = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Credentials</span>
        </h2>
        <div className="work-grid">
          {CREDENTIALS.map((cred, index) => (
            <motion.div 
              className="work-box" 
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div 
                className="credential-card"
                onMouseEnter={(e) => handleMouseEnterCard(e, index, cred.image, cred.name)}
                onMouseLeave={handleMouseLeaveCard}
                onClick={() => setLightbox({ image: cred.image, title: cred.name })}
                style={{ cursor: "pointer" }}
              >
                {/* Framed Certificate Image Container */}
                <div className="credential-image-frame">
                  <div className="badge-glow-light" />
                  <img
                    src={cred.image}
                    alt={cred.name}
                    className="credential-badge-img"
                    loading="lazy"
                  />
                </div>
                
                {/* Content Details */}
                <div className="credential-card-body">
                  <span className="credential-category">{cred.category}</span>
                  <h3 className="credential-title">{cred.name}</h3>

                  {/* Metadata Rows */}
                  <div className="credential-metadata-list">
                    {cred.metadata.map((meta, mIdx) => (
                      <div className="metadata-row" key={mIdx}>
                        <div className="metadata-label">
                          <span className="meta-icon">{meta.icon}</span>
                          <span>{meta.label}</span>
                        </div>
                        <span className={`metadata-value ${meta.isHighlight ? "highlight" : ""}`}>
                          {meta.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Skills / Tech Chips */}
                  <div className="credential-chips">
                    {cred.tools.map((tool, tIdx) => (
                      <span key={tIdx} className="credential-chip">
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="credential-actions">
                    <a
                      href={cred.credentialLink}
                      className="cred-btn primary-btn"
                      data-cursor="disable"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FiExternalLink /> View Credential
                    </a>
                    {cred.verifyLink && (
                      <a
                        href={cred.verifyLink}
                        className="cred-btn secondary-btn"
                        data-cursor="disable"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiCheckCircle /> Verify
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Hover Preview (Desktop only) */}
      <AnimatePresence>
        {hoverPreview && (
          <motion.div
            className="floating-hover-preview"
            style={{
              position: "fixed",
              top: hoverPreview.top,
              left: hoverPreview.left,
              zIndex: 99999
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onMouseEnter={handleMouseEnterPreview}
            onMouseLeave={handleMouseLeaveCard}
          >
            <div className="hover-preview-inner">
              <img
                src={hoverPreview.image}
                alt={hoverPreview.title}
                className="hover-preview-img"
              />
              <div className="hover-preview-caption">
                <span>{hoverPreview.title}</span>
                <span className="preview-hint">Click card for full view</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox-modal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="lightbox-close-btn"
                onClick={() => setLightbox(null)}
                aria-label="Close"
              >
                <FiX />
              </button>

              <div className="lightbox-img-wrapper">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="lightbox-img"
                />
              </div>
              
              <div className="lightbox-footer">
                <h3>{lightbox.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default Work;
