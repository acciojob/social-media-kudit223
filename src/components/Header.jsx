import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div style={{ backgroundColor: "violet", }}>
      <h1>GenZ</h1>
      <div style={{display:'flex',gap:'20px'}}>

      <Link to="/">Posts</Link>
      <Link to="/users">Users</Link>
      <Link to="/notifications">Notifications</Link>
      <Link to="/notifications">Refresh Notifications</Link>
      </div>
    </div>
  );
}

export default Header;
