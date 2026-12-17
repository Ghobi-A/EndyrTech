import { createRoot, hydrateRoot } from "react-dom/client";
import "./style.css";
import App from "./App";
const el = document.getElementById("root")!;
if (el.hasChildNodes()) hydrateRoot(el, <App />);
else createRoot(el).render(<App />);
