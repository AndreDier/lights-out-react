import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import RequireAuth from './components/RequireAuth';
import { AuthProvider } from './context/AuthContext';
import { ErrorDialogProvider } from './context/ErrorDialogContext';
import Contact from './pages/Contact';
import Environments from './pages/Environments';
import Home from './pages/Home';
import LearnMore from './pages/LearnMore';

// Scroll to the top on every route change, like a normal page load.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// HashRouter is used so the app works on GitHub Pages (a static host with no
// server-side rewrites): URLs look like /7/#/environments and refreshes never 404.
export default function App() {
  return (
    <AuthProvider>
      <ErrorDialogProvider>
        <HashRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/environments"
              element={
                <RequireAuth>
                  <Environments />
                </RequireAuth>
              }
            />
            <Route
              path="/learn-more"
              element={
                <RequireAuth>
                  <LearnMore />
                </RequireAuth>
              }
            />
            <Route
              path="/contact"
              element={
                <RequireAuth>
                  <Contact />
                </RequireAuth>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </ErrorDialogProvider>
    </AuthProvider>
  );
}
