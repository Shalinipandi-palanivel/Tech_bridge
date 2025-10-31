import React, { useEffect } from "react";
import "../Stylesheets/TechStack.css";
import AOS from "aos";
import "aos/dist/aos.css";
import js from "../Assets/JavaScript.png";
import node from "../Assets/node.png";
import react from "../Assets/react.png";
import ts from "../Assets/typescript.png";
import html from "../Assets/html.png";
import aws from "../Assets/aws.png";
import laravel from "../Assets/laravel.png";
import css from "../Assets/css.png";
import angular from "../Assets/angular.png";
import mongodb from "../Assets/mongodb.png";
import postgresql from "../Assets/postgresql.png";
import sql from "../Assets/sql.png";
import php from "../Assets/php.png";
import python from "../Assets/python.png";
import azure from "../Assets/azure.png";
import ios from "../Assets/apple.png";
import android from "../Assets/android.png";
import Benefits from "./Benefits";

const TechStack = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
    window.scrollTo({ behavior: "smooth", top: 0 });
  }, []);

  const cardItem = [
    html,
    css,
    ts,
    js,
    react,
    angular,
    node,
    php,
    laravel,
    mongodb,
    sql,
    postgresql,
    aws,
    python,
    azure,
    ios,
    android,
  ];

  return (
    <section
      className="techstack-bg container-fluid py-5 position-relative d-flex flex-column align-items-center"
    >
      <div className="container program-content position-relative">
        {/* <div className="position-relative"> */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center flex-wrap">
            <h1
              className="display-4 gradient-text py-5 text-center fw-bold  text-light"
             
              data-aos="fade-down"
              style={{fontFamily:"'Merriweather', serif"}}
            >
             End-to-End Expertise <br/> Web, Cloud, AI and Cyber Security
            </h1>
            {/* <p
              className="fs-5 text-center text-light py-5"
            >
              Complete domain based technologies taught by engineers
              who work with these technologies and expertised IT Professionals
            </p> */}
          </div>
          {/* </div> */}

          {/* ✅ Scrolling images */}
          <div className="scrolling-wrapper container" data-aos="fade-up">
            <div className="scrolling-content">
              {[
                ...cardItem,
                ...cardItem,
                ...cardItem,
                ...cardItem,
                ...cardItem,
              ].map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="Tech Logo"
                  className="tech-logo"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Benefits/>
    </section>
  );
};

export default TechStack;
