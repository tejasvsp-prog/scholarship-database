import { Route, Routes } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { RequireAuth } from './components/RequireAuth';
import Home from './pages/Home';
import Browse from './pages/Browse';
import ScholarshipDetail from './pages/ScholarshipDetail';
import Dashboard from './pages/Dashboard';
import CommonApp from './pages/CommonApp';
import Apply from './pages/Apply';
import SignIn from './pages/SignIn';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/scholarship/:id" element={<ScholarshipDetail />} />
          <Route path="/signin" element={<SignIn />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/common-app"
            element={
              <RequireAuth>
                <CommonApp />
              </RequireAuth>
            }
          />
          <Route
            path="/apply/:id"
            element={
              <RequireAuth>
                <Apply />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
