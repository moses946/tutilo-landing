import React from "react";
import "./FeaturesSection.css";
import howItWorksBg from "../../assets/How it works background image.png";
import pinIcon from "../../assets/pin 1.png";

const FeaturesSection = () => {
  const features = [
    {
      icon: "📄",
      title: "Create Your Personalized Blueprint",
      description: "Upload your notes or slides. Our AI instantly maps key concepts into a clear, visual learning path tailored to you eliminating overwhelm from day one.",
    },
    {
      icon: "🧠",
      title: "AI-Powered Insights",
      description: "See your course come alive in a connected mind map. Understand relationships between concepts and always know what to study next.",
    },
    {
      icon: "💬",
      title: "Interactive Support",
      description: "Test yourself with adaptive quizzes, review with smart flashcards, and chat with your AI tutor for instant help.",
    },
    {
      icon: "▶️",
      title: "Engaging Learning",
      description: "Learn your way with interactive diagrams, video explainers, and audio summaries designed to fit every learning style.",
    },
  ];

  return (
    <>
      <section 
        className="features-section" 
        id="how-it-works"
        style={{
          backgroundImage: `url(${howItWorksBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="features-title"><h2>How it Works</h2></div>

        <div className="features-container">
          {/* Section Title */}

          {/* Features Grid */}
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-pin">
                  <img src={pinIcon} alt="pin" />
                </div>
                <div className="feature-content">
                  <h3 className="feature-title">
                    <span className="feature-icon">{feature.icon}</span>
                    {feature.title}
                  </h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Background Section */}
      <div className="quote-bg">
        <p className="quote-text">Your Study Process, Reimagined.</p>
      </div>
    </>
  );
};

export default FeaturesSection;
