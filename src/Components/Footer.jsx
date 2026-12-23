import { AiFillInstagram, AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";
import { EMAIL, INSTAGRAM_URL } from "../links";

const Footer = () => {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <p className="footer-title">ISF Cal Poly</p>
          <p>International Student Friendship</p>
        </div>
        <nav aria-label="Footer">
          <a href="/#about">About</a>
          <a href="/#events">Past Events</a>
          <a href="/#calendar">Events Calendar</a>
          <Link to="/privacy">Privacy Policy</Link>
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${EMAIL}`}><AiOutlineMail aria-hidden="true" /> {EMAIL}</a>
          <a href={INSTAGRAM_URL}><AiFillInstagram aria-hidden="true" /> @isf_calpoly</a>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} ISF Cal Poly</div>
    </footer>
  );
};

export default Footer;
