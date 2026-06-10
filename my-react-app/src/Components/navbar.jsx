import { useState } from "react";


function Navbar() {
const [open, setOpen]= useState(false);


  return (
    <nav className="navbar">
      <h2 className="logo">MyPortfolio</h2>

      <div className="menu" onClick={()=> setOpen(!open)} >
<span></span>
<span></span>
<span></span>

      </div>

  <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;