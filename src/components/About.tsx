import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-layout-grid">
        {/* Left Column: 60% Text Column */}
        <div className="about-text-column">
          <h2 className="section-title">
            Engineering <span>with Purpose</span>
          </h2>

          <p className="about-main-desc">
            Software becomes remarkable when code transforms into genuine human leverage. For me, artificial intelligence isn't just a technical discipline—it's an amplifier for human creativity and decision-making.
          </p>

          <div className="about-cards-vertical">
            <div className="about-story-card">
              <h4>Why I Build Products</h4>
              <p>
                A great model is only as valuable as its interface. I build software to bridge the gap between complex machine learning backend models and effortless user experiences, creating products that feel natural rather than overwhelming.
              </p>
            </div>

            <div className="about-story-card">
              <h4>Problems That Excite Me</h4>
              <p>
                I am drawn to high-stakes operational challenges—like real-time stadium safety monitoring (ArenaMind AI) or multi-agent autonomous reasoning. I love taking chaotic, unstructured data streams and turning them into real-time decision intelligence.
              </p>
            </div>

            <div className="about-story-card">
              <h4>Currently Exploring</h4>
              <p>
                Currently diving deep into low-level systems programming through Harvard CS50x alongside my Data Science degree at IIT Madras and studies at IIEST Shibpur. My focus is mastering fundamental computer science principles that power next-generation AI infrastructure.
              </p>
            </div>

            <div className="about-story-card">
              <h4>Future Vision</h4>
              <p>
                Architecting autonomous AI products that seamlessly fuse machine intelligence, real-time data streaming, and elegant user experience design to solve meaningful real-world problems.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: 40% Dedicated Character Stage */}
        <div className="about-character-stage">
          {/* Reserved space for 3D character canvas alignment */}
        </div>
      </div>
    </div>
  );
};

export default About;
