import { useState, useEffect } from "react";
import "../Stylesheets/PopupNotifications.css";

const PopupNotifications = () => {
  const [activePopup, setActivePopup] = useState(null);
  const [index, setIndex] = useState(0);

  // Mock data 
  const notifications = [
    {
      id: 1,
      type: "success",
      title: "NB Media's New Launch!",
      message: "Launching a Career-focused program.",
      action: "Enroll Here",
      path: "/contact",
      side: "right",
      duration: 6000,
    },

    {
      id: 2,
      type: "info",
      title: "100% Job Placement ",
      message: "Every graduate gets placed in our company in 6 months.",
      action: "Learn More",
      path: "/guaranteed-placement",
      side: "right",
      duration: 6000, // same display duration for consistency
    },
    {
      id: 3,
      type: "info",
      title: "Premium Learning Access",
      message: "Learning platforms included in your package.",
      action: "View Benefits",
      path: "/benefits",
      side: "right",
      duration: 6000,
    },

    {
      id: 4,
      type: "success",
      title: "ELCOT IT SEZ",
      message:
        "Recognized by ELCOT IT SEZ — a hub of technology, collaboration, and sustainable growth in the IT industry.",
      action: "Know More",
      path: "https://nbmediatech.com/home",
      side: "right",
      duration: 6000,
    },
  ];

  useEffect(() => {
    if (notifications.length === 0) return;

    let showTimer, hideTimer;

    const showPopup = () => {
      const current = notifications[index];
      setActivePopup(current);

      // Hide after duration
      hideTimer = setTimeout(() => {
        setActivePopup(null);

        // Move to next popup after interval
        showTimer = setTimeout(() => {
          setIndex((prev) => (prev + 1) % notifications.length);
        }, 8000); // interval between popups
      }, current.duration);
    };

    showPopup();

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [index]); // runs whenever index changes

  const handlePopupClick = (action) => {
    console.log(`Popup action clicked: ${action}`);
    setActivePopup(null);
  };

  const handleClosePopup = () => {
    setActivePopup(null);
    console.log("Popup closed by user");
  };

  if (!activePopup) return null;

  const typeClasses = {
    success: "popup-success",
    info: "popup-info",
    warning: "popup-warning",
    error: "popup-error",
  };

  return (
    <div
      className={`popup-container ${
        activePopup.side === "left" ? "popup-left" : "popup-right"
      }`}
    >
      <div
        className={`card popup-card shadow-lg ${typeClasses[activePopup.type]} text-light`} style={{background:"linear-gradient(180deg, black, #243b55, black)", marginTop:"500px",boxShadow: "0px 20px 20px "}}
      >
        {/* Close Button */}
        <button
          onClick={handleClosePopup}
          className=" btn-close position-absolute top-0 end-0 m-3 bg-light rounded-pill"
        ></button>

        <div className="card-body">
          <h5 className="card-title fw-bold">{activePopup.title}</h5>
          <p className="card-text  text-light">{activePopup.message}</p>
          <button
            onClick={() => handlePopupClick(activePopup.action)}
            className="btn btn-sm btn-light fw-semibold w-100 mt-2"
          >
            <a className="text-decoration-none" href={activePopup.path}>
              {" "}
              {activePopup.action}
            </a>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="progress popup-progress">
          <div
            className={`progress-bar progress-bar-striped progress-bar-animated bg-dark`}
            style={{ animationDuration: `${activePopup.duration}ms` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default PopupNotifications;
