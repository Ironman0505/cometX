import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact">
      <h3>Connect with me</h3>
      <div className="footer-icons">
        <a href="https://github.com/Ironman0505" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/mendu-kowshik-reddy/" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        {/* <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>
        <a href="https://instagram.com/yourusername" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a> */}
      </div>
      <p>©{new Date().getFullYear()} Mendu Kowshik Reddy</p>
    </footer>
  );
};

export default Footer;
