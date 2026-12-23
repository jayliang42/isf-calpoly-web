import { Fade } from "react-awesome-reveal";
import details1 from "../Images/details/details1.jpg";
import details2 from "../Images/details/details2.jpg";
import details3 from "../Images/details/details3.jpg";
import { INSTAGRAM_URL } from "../links";

const events = [
  {
    title: "Celebration of Lunar New Year",
    text: "A big shoutout to all performers, facilitators, organizers and ISI team who hosted and cooked delicious food for all of us.",
    image: details1,
    alt: "Guests gathered around red tables outdoors during the Lunar New Year celebration",
  },
  {
    title: "Multi-Cultural Potluck Dinner",
    text: "There was a variety of food and dessert from different countries.",
    image: details2,
    alt: "Group photo of students and hosts at the potluck dinner",
  },
  {
    title: "Morro Bay Kayaking",
    text: "Kayaking Morro Bay from Central Coast Outdoors ensures you will see the wonders of this extraordinary National Estuary.",
    image: details3,
    alt: "Students in life jackets on the dock beside their kayaks in Morro Bay",
  },
];

const Events = () => {
  return (
    <section id="events">
      <div className="container">
        <div className="section-heading">
          <h2>Some of Our Past Events</h2>
          <a href={INSTAGRAM_URL} className="text-link">See more on Instagram</a>
        </div>
        <div className="event-grid">
          {events.map(({ title, text, image, alt }) => (
            <Fade key={title} className="event" duration={400} triggerOnce>
              <article>
                <img src={image} alt={alt} loading="lazy" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
