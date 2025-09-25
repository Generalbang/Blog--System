import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import "./output.css";

import App from "./App.jsx";
import { BlogProvider } from "./context/Context.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BlogProvider>
      <App />
    </BlogProvider>
  </StrictMode>
);
