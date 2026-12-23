import hero from "../Images/hero.jpg";
import { INTEREST_FORM_URL } from "../links";

const Hero = () => {
  return (
    <section id="hero">
      <div className="hero-content">
        <h1>International Student Friendship</h1>
        <p>
          The Cal Poly International Student Friendship Club wants to build lasting friendships
          among international students, scholars and Christian American friends.
        </p>
        <p>
          If this is your first time hearing about us and would like to join our email list, fill
          out the interest form.
        </p>
        <div className="hero-actions">
          <a href={INTEREST_FORM_URL} className="button button-solid">Fill out the interest form</a>
          <a href="#calendar" className="text-link">See upcoming events</a>
        </div>
      </div>
      <img
        className="hero-photo"
        src={hero}
        width="2048"
        height="1364"
        alt="ISF students and friends waving at the camera in front of Morro Rock"
      />
    </section>
  );
};

export default Hero;
