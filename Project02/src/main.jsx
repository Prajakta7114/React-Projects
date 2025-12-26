import { createRoot } from "react-dom/client";
import App from "./App";
import { HomeProvider } from "./HomeContext";

createRoot(document.getElementById("root")).render(
  // <HomeProvider>
    <App />
  // </HomeProvider>
);
