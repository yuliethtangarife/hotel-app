import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", padding: "10px", background: "#f44336", color: "#fff" }}>
      <Link to="/" style={{ color: "white", textDecoration: "none", marginRight: "20px" }}>🏨 Hotel</Link>
      <Link to="/" style={{ color: "white", textDecoration: "none", marginRight: "10px" }}>Rooms</Link>
      <Link to="/room" style={{ color: "white", textDecoration: "none" }}>Book Now</Link>
    </nav>
  );
}

export default Navbar;
