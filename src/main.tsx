import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = <App router={(children) => <BrowserRouter>{children}</BrowserRouter>} />;

// Public pages arrive prerendered. The dev server and the demo portal start empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
