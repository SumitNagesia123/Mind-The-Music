import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import MiniPlayer from "./components/MiniPlayer";
import ProtectedRoute from "./components/ProtectedRoute";

import Discover from "./pages/Discover";
import Radio from "./pages/Radio";
import Podcasts from "./pages/Podcasts";
import Favourites from "./pages/Favourites";
import Playlists from "./pages/Playlists";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/auth";

  return (
    <>
      {/* AUTH PAGE — FULLSCREEN */}
      {isAuthPage ? (
        <Routes>
          <Route path="/auth" element={<Auth />} />
        </Routes>
      ) : (
        /* APP LAYOUT */
        <div className="dashboard">
          <Sidebar />

          <main className="main">
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Discover />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/radio"
                element={
                  <ProtectedRoute>
                    <Radio />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/podcasts"
                element={
                  <ProtectedRoute>
                    <Podcasts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/favourites"
                element={
                  <ProtectedRoute>
                    <Favourites />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/playlists"
                element={
                  <ProtectedRoute>
                    <Playlists />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>

          <MiniPlayer />
        </div>
      )}
    </>
  );
}
