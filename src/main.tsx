import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Import GSAP config FIRST to register plugins before any component mounts
import "./gsap.config";

import "./index.css";
import "./App.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>
);
