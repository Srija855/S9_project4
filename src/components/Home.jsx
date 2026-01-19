import { Link } from "react-router-dom";
import "./styles.css";

function Home() {
  return (
    <>
      {/* Navigation */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Page Content */}
      <h1>This is the Home page</h1>
    </>
  );
}

export default Home;
