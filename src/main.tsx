import { createRoot } from "react-dom/client";
import { App } from "./App";

// Rekkefølgen på CSS-importene har betydning for debugging-øvelsene:
// base -> components -> layout (samme kaskade som i den originale siden).
import "./styles/base.css";
import "./styles/components.css";
import "./styles/layout.css";

// Bevisst UTEN <StrictMode>: i dev ville StrictMode kjørt effektene to ganger,
// og da hadde Network-fanen vist to /api-kall per lasting. Det ville gjort
// Network-øvelsene (feil 9 og 10) forvirrende. Vi vil ha nøyaktig ett kall hver.
createRoot(document.getElementById("root")!).render(<App />);
