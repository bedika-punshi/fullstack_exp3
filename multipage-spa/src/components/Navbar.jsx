import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>PORTFOLIO</h2>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}

export default Navbar;




