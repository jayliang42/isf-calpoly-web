import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import globe from "../Images/isf-globe.jpg";
import { INTEREST_FORM_URL } from "../links";

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="container site-header-inner">
        <a href="/" className="brand">
          <img src={globe} alt="" width="40" height="40" />
          <span>ISF Cal Poly</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>

        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main">
          <a href="/#about" onClick={close}>About</a>
          <a href="/#events" onClick={close}>Past Events</a>
          <a href="/#calendar" onClick={close}>Events Calendar</a>
          <a href={INTEREST_FORM_URL} className="nav-cta" onClick={close}>Interest form</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
