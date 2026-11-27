import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import RequireAuth from './components/auth/RequireAuth';
import ScrollToTop from './components/layout/ScrollToTop';
import { AuthProvider } from './context/AuthContext';
import { ErrorDialogProvider } from './context/ErrorDialogContext';
import Contact from './pages/Contact';
import Environments from './pages/Environments';
import Home from './pages/Home';
import LearnMore from './pages/LearnMore';

// HashRouter is used so the app works on GitHub Pages (a static host with no
// server-side rewrites): URLs look like /10/#/environments and refreshes never 404.
// Every page except Home is wrapped in RequireAuth (signed-in users only).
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
