// Import reusable article card component
import ArticleCard from "../components/ArticleCard";

// Saved Articles page component
export default function Saved({ saved, setSaved }) {

  // Function to save or unsave articles
  const toggleSaveArticle = (article) => {

    // Check if article already exists in saved array
    const exists = saved.some(a => a.title === article.title);

    let updated;

    if (exists) {

      // Remove article from saved list
      updated = saved.filter(a => a.title !== article.title);

    } else {

      // Add article to saved list
      updated = [...saved, article];
    }

    // Update saved article state
    setSaved(updated);

    // Store updated saved articles in localStorage
    localStorage.setItem("savedArticles", JSON.stringify(updated));
  };

  return (
    <div>

      <h1>Saved Articles</h1>

      {/* Display message if no saved articles exist */}
      {saved.length === 0 && <p>No saved articles yet.</p>}

      {/* Render all saved article cards */}
      {saved.map((article, index) => (
        <ArticleCard
          key={index}
          article={article}
          saved={true}
          onToggleSave={toggleSaveArticle}
        />
      ))}

    </div>
  );
}