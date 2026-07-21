import { motion } from "framer-motion";
import "./styles/Snapshot.css";

const snapshotItems = [
  { icon: "📍", label: "Bankura, India", status: "online" },
  { icon: "🎓", label: "IIEST Shibpur", status: "active" },
  { icon: "📚", label: "IIT Madras BS in Data Science & Applications", status: "active" },
  { icon: "🚀", label: "Building AI Products", status: "building" },
  { icon: "🧠", label: "Learning Harvard CS50", status: "learning" },
];

const Snapshot = () => {
  return (
    <div className="snapshot-wrapper">
      <motion.div 
        className="snapshot-glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="snapshot-title">
          <span className="snapshot-pulse"></span>
          CURRENTLY
        </div>
        
        <div className="snapshot-items">
          {snapshotItems.map((item, idx) => (
            <motion.div 
              key={idx} 
              className="snapshot-chip"
              whileHover={{ scale: 1.04, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <span className="snapshot-icon">{item.icon}</span>
              <span className="snapshot-label">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Snapshot;
