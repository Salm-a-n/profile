import './App.css';
import React from 'react';
import image from "./images/bike3.jpg"
function ProfileCard() {
  const name = "Salman";
  const description = "A passionate full-stack developer who loves building scalable web applications.";

  const cardStyle = {
    border: '2px solid #007bff',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    width: '300px',
    textAlign: 'center'
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div style={cardStyle}>
        <h3>{name}</h3>
        <p>{description}</p>
        <img
          src={image}
          alt="Internal Profile"
          className="img-fluid mb-3"
          style={{ width: '150px', borderRadius: '50%' }}
        />
      </div>
    </div>
  );
};
export default ProfileCard;
