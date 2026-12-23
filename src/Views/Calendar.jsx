import { useState } from "react";
import { ReactEmbeddedGoogleCalendar } from "react-embedded-google-calendar";
import { INTEREST_FORM_URL } from "../links";

const calendarUrl = (mode) =>
  `https://calendar.google.com/calendar/embed?height=600&wkst=1&bgcolor=%23ffffff&ctz=America%2FLos_Angeles&showTitle=0&showTz=0&showCalendars=0&showPrint=0&mode=${mode}&showDate=1&showNav=1&src=aXNmY2FscG9seUBnbWFpbC5jb20&color=%23EF6C00`;

const Calendar = () => {
  // A month grid is unreadable on a phone, so small screens start with the list view.
  const [mode] = useState(() =>
    window.matchMedia?.("(max-width: 767px)").matches ? "AGENDA" : "MONTH"
  );

  return (
    <section id="calendar">
      <div className="container">
        <div className="calendar-intro">
          <h2>Future Events</h2>
          <div>
            <p>
              Check out our upcoming events, click one and sign up with the Google form. If it is
              your first time attending our events, please fill out the interest form first.
            </p>
            <a href={INTEREST_FORM_URL} className="button button-solid">Fill out the interest form</a>
          </div>
        </div>
        <div className="calendar-frame">
          <ReactEmbeddedGoogleCalendar publicUrl={calendarUrl(mode)} height="600px" />
        </div>
      </div>
    </section>
  );
};

export default Calendar;
