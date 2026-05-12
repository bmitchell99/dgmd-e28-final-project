// Import routing components from React Router
import { Routes, Route } from "react-router-dom";

// Import React hook for state management
import { useState } from "react";

// Import shared components and pages
import Nav from "./components/Nav";
import Home from "./pages/Home";
import Saved from "./pages/Saved";
import AddArticle from "./pages/AddArticle";

// Main App component that handles routing and shared state
export default function App() {

  // Global state for saved articles, initialized from localStorage if available
  const [saved, setSaved] = useState(
    JSON.parse(localStorage.getItem("savedArticles")) || []
  );

  return (
    <div>

      <Nav />

      <Routes>

        {/* Home page route */}
        <Route
          path="/"
          element={
            <Home
              saved={saved}
              setSaved={setSaved}
            />
          }
        />

        {/* Saved articles page route */}
        <Route
          path="/saved"
          element={<Saved saved={saved} setSaved={setSaved} />}
        />

        {/* Add article page route */}
        <Route
          path="/add"
          element={<AddArticle />}
        />

      </Routes>

    </div>
  );
}