import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import logoImg from "../assets/logo/logo.png";

const loadingMessages = [
  "Initializing Workspace...",
  "Loading AI Models...",
  "Compiling Projects...",
  "Preparing Experience...",
  "Almost Ready..."
];

const Loading = ({ percent: _percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Progress line animation over 1.6s
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Sequential message cycling
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => {
        if (prev < loadingMessages.length - 1) {
          return prev + 1;
        }
        clearInterval(msgInterval);
        return prev;
      });
    }, 320);

    // Fade out and finish after 1.8s
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        import("./utils/initialFX").then((module) => {
          if (module.initialFX) {
            module.initialFX();
          }
          setIsLoading(false);
        });
      }, 500);
    }, 1800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(msgInterval);
      clearTimeout(fadeTimer);
    };
  }, [setIsLoading]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          className="cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Subtle animated mesh background */}
          <div className="loader-mesh">
            <div className="loader-blob beige" />
            <div className="loader-blob blue" />
          </div>

          <div className="loader-center">
            {/* Logo */}
            <motion.img
              src={logoImg}
              alt="Abhirup De Logo"
              className="loader-logo"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />

            {/* Name */}
            <motion.h1 
              className="loader-name"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Abhirup De
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              className="loader-role"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              AI Product Builder & Software Engineer
            </motion.p>

            {/* Thin progress line */}
            <div className="loader-progress-track">
              <motion.div 
                className="loader-progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Sequential Messages */}
            <div className="loader-msg-box">
              <AnimatePresence mode="wait">
                <motion.span
                  key={msgIndex}
                  className="loader-msg"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {loadingMessages[msgIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  setLoading(100);
  return {
    loaded: () => Promise.resolve(100),
    percent: 100,
    clear: () => setLoading(100)
  };
};
