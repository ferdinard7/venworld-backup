import React from "react";
import { Link } from "react-router-dom";
import "./NotFoundPage.css"; 

const NotFoundPage = () => {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <img
          src="https://illustrations.popsy.co/white/resistance-band.svg"
          alt="404 illustration"
          className="notfound-image"
        />
        <h1 className="notfound-title">Oops! Page Not Found</h1>
        <p className="notfound-text">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <Link to="/" className="notfound-button">
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;