import { Fade } from "react-awesome-reveal";
import { MdLocalAirport } from "react-icons/md";
import { IoFastFoodSharp } from "react-icons/io5";
import { GiHiking, GiThreeFriends } from "react-icons/gi";

const activities = [
  {
    title: "Dinner Events",
    text: "We have dinner events bi-weekly, come join us and meet new friends!",
    Icon: IoFastFoodSharp,
    color: "orange",
  },
  {
    title: "Airport Pick Up",
    text: "If you need free airport or Amtrak station pick up, contact us!",
    Icon: MdLocalAirport,
    color: "blue",
  },
  {
    title: "Outdoor Activities",
    text: "We hang out together, check out our future events and sign up!",
    Icon: GiHiking,
    color: "green",
  },
  {
    title: "Community for Overseas Students",
    text: "We provide a welcoming space for international students.",
    Icon: GiThreeFriends,
    color: "red",
  },
];

const About = () => {
  return (
    <>
      <section id="about">
        <div className="container about-grid">
          <h2>In other words, we want to be your friends!</h2>
          <div>
            <p>
              The Cal Poly International Student Friendship Club wants to build lasting friendships
              among international students, scholars and Christian American friends by caring for and
              fostering one another's unique interests – physical, social, emotional, and spiritual.
            </p>
            <p>
              We seek to help the Cal Poly, San Luis Obispo international student community reach
              their full potential as leaders.
            </p>
            <p className="affiliation">Affiliated with International Students Inc.</p>
          </div>
        </div>
      </section>

      <section id="what-we-do">
        <div className="container">
          <h2>What We Do</h2>
          <Fade duration={400} triggerOnce>
            <ul className="activities">
              {activities.map(({ title, text, Icon, color }) => (
                <li key={title}>
                  <span className={`activity-icon ${color}`}><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </Fade>
        </div>
      </section>
    </>
  );
};

export default About;
