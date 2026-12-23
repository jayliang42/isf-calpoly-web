import { useEffect } from "react";
import Header from "./Components/Header";
import Hero from "./Views/Hero";
import About from "./Views/About";
import Events from "./Views/Events";
import Calendar from "./Views/Calendar";
import Footer from "./Components/Footer";

const Home = () => {
  // Sections do not exist yet when the browser first handles a link such as /#events.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="Home">
      <Header />
      <main>
        <Hero />
        <About />
        <Events />
        <Calendar />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
