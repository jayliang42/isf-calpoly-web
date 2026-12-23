import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

const PrivacyPolicy = () => {
  // The footer link opens this page while the reader is at the bottom of the home page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <Header />
      <main id="privacy" className="container">
        <h1>ISI Privacy Policy</h1>
        <p>
          If you give your information to us to be invited to our events and programs, you have a
          right to expect that we will keep your information safe. We respect that. We never have
          and never will share our mailing list with an outside organization for any reason. The
          information you give us is used to invite you to activities, including meals and social
          occasions. Your data is secure with us.
        </p>
        <p>
          One final note: We have no connection to any government and just focus on loving
          international students here. We realize other organizations may use the “ISI” acronym.
          However, please be assured, International Students, Inc. is not associated with them in
          any way.
        </p>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
