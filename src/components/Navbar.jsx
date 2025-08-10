import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#ddd" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
    </nav>
  );
}
