import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { syncNewYearEdition } from "./lib/newYear";
import "./index.css";

const stopEditionSync = syncNewYearEdition();
if (import.meta.hot) import.meta.hot.dispose(stopEditionSync);

createRoot(document.getElementById("root")!).render(<App />);
