import { Link } from "react-router-dom";
import "./styles.css";

function Master() {
  return (
    <>
      {/* Navigation */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about" state={{ course: "CSE" }}>
          About
        </Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Main Content */}
      <h1>This is the main page, you know!!!</h1>
    </>
  );
}

export default Master;
