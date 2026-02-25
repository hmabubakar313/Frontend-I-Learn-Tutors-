import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import StartGame from "./game/game.ts";
import { Toaster } from "react-hot-toast";

StartGame("game-root", "");

const params = new URLSearchParams(window.location.search);
const authToken = params.get("token");
if (authToken) localStorage.setItem("authToken", authToken);

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
		<Toaster />
	</StrictMode>,
);
