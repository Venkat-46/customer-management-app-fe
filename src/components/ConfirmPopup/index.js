import React from "react";
import "./index.css";

const ConfirmPopup = ({ message, onConfirm, onCancel }) => {
  if (!message) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <p>{message}</p>
        <div className="popup-actions">
          <button className="confirm" onClick={onConfirm}>Yes</button>
          <button className="cancel" onClick={onCancel}>No</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPopup;
