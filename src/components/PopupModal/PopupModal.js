import React, { useEffect, useState } from 'react';
import './PopupModal.css'; 

const PopupModal = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 1000); // Show after 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setShow(false);

  if (!show) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-modal">
        <button className="popup-close" onClick={handleClose}>X</button>
        <h3>Subscribe to Our Newsletter</h3>
        <p>Stay updated with the latest news and offers!</p>
        <input type="email" placeholder="Enter your email" className="form-control mb-2" />
        <button className="btn btn-primary w-100">Subscribe</button>
      </div>
    </div>
  );
};

export default PopupModal;