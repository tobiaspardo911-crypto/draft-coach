import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const mount = document.getElementById("root");
if (mount) {
  // Quitar el aviso de arranque (sólo visible si la app no arrancaba) antes de montar.
  mount.innerHTML = "";
  createRoot(mount).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
