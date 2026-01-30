import { Link, useLocation } from "react-router-dom";

function FloatingButtons() {
  const { pathname } = useLocation();

  return (
    <div className="floating-buttons">
      {/* Show Home if not on Home */}
      {pathname !== "/" && pathname !== "/home" && (
        <Link to="/home" className="float-btn">Home</Link>
      )}

      {/* Show About if not on About */}
      {pathname !== "/about" && (
        <Link to="/about" className="float-btn">About</Link>
      )}

      {/* Show Contact if not on Contact */}
      {pathname !== "/contact" && (
        <Link to="/contact" className="float-btn">Contact</Link>
      )}
    </div>
  );
}

export default FloatingButtons;
