// Import Link component from React Router for client-side navigation
import { Link } from "react-router-dom";

// Navigation bar component
export default function Nav() {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>

      <Link to="/">Home</Link> |{" "}

      <Link to="/saved">Saved</Link> |{" "}

      <Link to="/add">Add Article</Link>

    </nav>
  );
}