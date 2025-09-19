import React from "react";
import "./Card.css";

function Card({ user }) {
  return (
    <div className="card">
      <div className="card-left">
        <img 
          className="avatar" 
          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}&mood=happy`}
          alt={user.username} 
        />
      </div>
      <div className="card-right">
        <h2>{user.name}</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Company:</strong> {user.company.name}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Address:</strong> {`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`}</p>
      </div>
    </div>
  );
}

export default Card;
