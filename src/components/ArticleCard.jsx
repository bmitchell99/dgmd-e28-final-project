// Reusable component for displaying individual article information
export default function ArticleCard({ article, onToggleSave, saved }) {

  return (

    // Card container styling
    <div style={{
      border: "1px solid #ddd",
      padding: "10px",
      margin: "10px 0"
    }}>

      <h3>{article.title}</h3>

      {article.category && (
        <p><strong>Category:</strong> {article.category}</p>
      )}

      {/* Display where the article came from */}
      {article.type && (
        <p><strong>Source:</strong> {article.type}</p>
      )}

      {article.link && (
        <a href={article.link} target="_blank">
          Read Article
        </a>
      )}

      <br /><br />

      {/* Save/unsave article button */}
      {onToggleSave && (
        <button onClick={() => onToggleSave(article)}>

          {/* Change button text depending on save state */}
          {saved ? "Unsave" : "Save"}

        </button>
      )}

    </div>
  );
}