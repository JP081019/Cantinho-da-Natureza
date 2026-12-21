import { createRoot, hydrateRoot } from "react-dom/client";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles/site.css";
import { App } from "./App";

const root = document.getElementById("root");
if (root?.hasAttribute("data-prerendered")) {
  hydrateRoot(root, <App />);
} else if (root) {
  createRoot(root).render(<App />);
}
