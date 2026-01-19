import { Link, useLocation } from "react-router-dom";
import "./styles.css";

function About() {
  const location = useLocation();

  return (
    <>
      {/* Navigation */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Content */}
      <h1>This is the About Page</h1>

      <p>
        I belong to CSE{" "}
        <strong>
          {location.state?.course || "(course not provided)"}
        </strong>
      </p>
    </>
  );
}

export default About;
