import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { ThemeProvider } from "./ThemeContext";
import { AudioProvider } from "./AudioContext";
import { AuthProvider } from "./AuthContext";
import { FavouritesProvider } from "./FavouritesContext";
import { PlaylistsProvider } from "./PlaylistsContext";
import { HistoryProvider } from "./HistoryContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <HistoryProvider>
        <AudioProvider>
          <FavouritesProvider>
            <PlaylistsProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </PlaylistsProvider>
          </FavouritesProvider>
        </AudioProvider>
      </HistoryProvider>
    </AuthProvider>
  </ThemeProvider>
);
