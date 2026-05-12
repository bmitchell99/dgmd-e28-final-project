// Import React core library
import React from "react";

// Import React DOM for rendering the app to the browser
import ReactDOM from "react-dom/client";

// Import BrowserRouter to enable routing in the application
import { BrowserRouter } from "react-router-dom";

// Import main App component
import App from "./App.jsx";

import "./index.css";

// Create root React application and render it into the HTML element with id "root"
ReactDOM.createRoot(document.getElementById("root")).render(

  // Wrap the entire app in BrowserRouter to enable page routing
  <BrowserRouter>

    <App />

  </BrowserRouter>
);