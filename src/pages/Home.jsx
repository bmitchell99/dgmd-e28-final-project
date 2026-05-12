// Import React hooks and reusable article card component
import { useEffect, useState } from "react";
import ArticleCard from "../components/ArticleCard";

// Home page component
export default function Home({ articles, saved, setSaved }) {

  // Loading state while articles are being fetched
  const [loading, setLoading] = useState(true);


  // Check if an article has already been saved
  const isSaved = (article) => {
    return saved.some(a => a.title === article.title);
  };

  // Save or remove article from saved list
  const toggleSaveArticle = (article) => {

    let updated;

    // Check whether article already exists in saved array
    const exists = saved.some(a => a.title === article.title);

    if (exists) {

      // Remove article from saved list
      updated = saved.filter(a => a.title !== article.title);

    } else {

      // Add article to saved list
      updated = [...saved, article];
    }

    // Update React state
    setSaved(updated);

    // Store updated saved articles in localStorage
    localStorage.setItem("savedArticles", JSON.stringify(updated));
  };

  // LOAD API + LOCAL DATA

  // Load articles when component first renders
  useEffect(() => {

    // Async function to fetch API data
    const fetchArticles = async () => {
      try {

        // Fetch global health articles from API
        const res = await fetch(
          "https://api.gdeltproject.org/api/v2/doc/doc?query=global%20health&mode=ArtList&format=json"
        );

        // Convert API response to JSON
        const data = await res.json();

        // Store API article array
        const apiArticles = data.articles || [];

        // Load user-created articles from localStorage
        const userArticles =
          JSON.parse(localStorage.getItem("userArticles")) || [];

        // Load saved articles from localStorage
        const savedArticles =
          JSON.parse(localStorage.getItem("savedArticles")) || [];

        // Reformat API article structure
        const formattedAPI = apiArticles.map(a => ({
          id: a.url,
          title: a.title,
          link: a.url,
          type: "API"
        }));

        // Label user-created articles
        const formattedUser = userArticles.map(a => ({
          ...a,
          type: "USER"
        }));

        // Label saved articles
        const formattedSaved = savedArticles.map(a => ({
          ...a,
          type: "SAVED"
        }));

        // Combine all article sources into one array
        const all = [
          ...formattedAPI,
          ...formattedUser,
          ...formattedSaved
        ];

        // Store combined articles in local state
        setLocalArticles(all);

        // Turn off loading state
        setLoading(false);

      } catch (err) {

        // Fallback mode if API request fails
        console.log("API failed, fallback mode", err);

        // Load only localStorage data if API fails
        const userArticles =
          JSON.parse(localStorage.getItem("userArticles")) || [];

        const savedArticles =
          JSON.parse(localStorage.getItem("savedArticles")) || [];

        setLocalArticles([
          ...userArticles,
          ...savedArticles
        ]);

        setLoading(false);
      }
    };

    // Run article fetch function
    fetchArticles();

  }, []);

  // Local article state used for rendering
  const [localArticles, setLocalArticles] = useState([]);

  return (
    <div>

      <h1>Global Health Explorer</h1>

      <p>Explore global health articles from multiple sources.</p>

      {/* Display loading message while fetching data */}
      {loading && <p>Loading articles...</p>}

      {/* Render article cards once loading is complete */}
      {!loading &&
        localArticles.map((article, index) => (
          <ArticleCard
            key={index}
            article={article}
            onToggleSave={toggleSaveArticle}
            saved={isSaved(article)}
          />
        ))
      }

    </div>
  );
}