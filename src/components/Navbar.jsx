import { Link } from "react-scroll";

import  MeteorIcon from '../assets/meteor.png';

export default function Navbar() {
  return (
    <nav className="navbar">
      <img  src={MeteorIcon} className="logo" />
      <Link to="hero" smooth={true} duration={500}>Home</Link>
      <Link to="about" smooth={true} duration={500}>About</Link>
      <Link to="projects" smooth={true} duration={500}>Projects</Link>
      <Link to="contact" smooth={true} duration={500}>Contact</Link>
    </nav>
  );
}
