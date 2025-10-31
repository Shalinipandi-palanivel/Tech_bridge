import React from "react";
import "../Stylesheets/NBMedia.css";
import nb from "../Assets/nb.png";
import aws from "../Assets/aws.png";

const NBMedia = () => {
  const stacks = [
    {
      name: "HTML5",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "Angular",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    },
    {
      name: "Laravel",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    },
    {
      name: "Ios",
      icon: "https://cdn.simpleicons.org/apple",
    },
    {
      name: "Android",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "AWS",
      icon: "https://www.logo.wine/a/logo/Amazon_Web_Services/Amazon_Web_Services-Logo.wine.svg",
    },
    {
      name: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    },
    {
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "PostgreSQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
  ];

  const points = [
    "Bridges the gap between learning and lasting employment.",
    "6 months of intensive internship training",
    "1-year guaranteed job placement upon completion of internship",
    "Hands-on training with latest technical in-demand skills",
  ];

  return (
    <section className="nbmedia-section">
      <div></div>
      {/* Left Column */}
      <div className="nbmedia-left mx-5 px-5 ">
        <h2
          className="share-tech-mono-regular mb-3 fw-bold d-flex"
          style={{ alignItems: "flex-end" }}
        >
          <img src={nb} alt="NBMedia Logo" className="me-2" /> NBMedia's New
          Launch!
        </h2>
        <div
          className=" display-6 mt-2 fw-bold tag"
          style={{ fontFamily: "'Epunda Slab', serif" }}
        >
          Learn, Train And Get Hired
        </div>
        <p className=" mt-3-2 fs-5" style={{ lineHeight: "1.8" }}>
          NB Media proudly introduces a <em>Career-Focused Program {" "}</em> 
          designed to sharpen your skills. 
        </p>
        <ul className="nbmedia-points">
          {points.map((point, index) => (
            <li key={index} className="list-unstyled fs-5">
              {" "}
              <img
                src="https://cdn.prod.website-files.com/62a8969da1ab561666c8c408/633afe7b71caab29c5b0d068_material-symbols_check-circle.svg"
                alt="check icon"
                className="icon-check-circle pe-3"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Column - Infinite Vertical Scroll */}
      <div className="nbmedia-right">
        <div className="fade-overlay"></div>
        <div className="nbmedia-scroll">
          {[...stacks, ...stacks, ...stacks].map((stack, index) => (
            <div
              className={`tech-card ${index % 2 === 0 ? "left" : "right"}`}
              key={index}
            >
              <img src={stack.icon} alt={stack.name} />
              <span>{stack.name}</span>
            </div>
          ))}
        </div>
        <div className="fade-overlay bottom"></div>
      </div>
      <div></div>
    </section>
  );
};

export default NBMedia;
