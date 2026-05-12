// Import React hook for managing form state
import { useState } from "react";

// Add Article page component
export default function AddArticle() {

  // State for article title input
  const [title, setTitle] = useState("");

  // State for selected article category
  const [category, setCategory] = useState("policy");

  // Handle form submission
  const handleSubmit = (e) => {

    // Prevent page refresh on form submit
    e.preventDefault();

    // Create new article object
    const newArticle = {
      id: Date.now(),
      title,
      category,
      type: "USER"
    };

    // Load existing user-created articles from localStorage
    const existing =
      JSON.parse(localStorage.getItem("userArticles")) || [];

    // Add new article to existing array
    const updated = [...existing, newArticle];

    // Save updated article array to localStorage
    localStorage.setItem("userArticles", JSON.stringify(updated));

    // Reset form fields after submission
    setTitle("");
    setCategory("policy");

    alert("Article added!");
  };

  return (
    <div>

      <h1>Add Article</h1>

      {/* Form for adding custom articles */}
      <form onSubmit={handleSubmit}>

        {/* Text input for article title */}
        <input
          type="text"
          placeholder="Article title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        {/* Dropdown menu for selecting article category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="policy">Policy</option>
          <option value="climate">Climate</option>
          <option value="equity">Equity</option>
        </select>

        <br /><br />

        <button type="submit">
          Add Article
        </button>

      </form>

    </div>
  );
}