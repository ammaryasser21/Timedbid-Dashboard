import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Auctions from './pages/Auctions';
import UsersPage from './pages/Users';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Blog from './pages/Blog';
import Orders from './pages/Orders';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { ThemeProvider } from './contexts/ThemeContext';
import CustomToaster from './components/ui/CustomToaster';
import './styles/global.css';
import NotFound from './pages/NotFound';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ThemeProvider>
      <Router>
        <AppContent sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      </Router>
    </ThemeProvider>
  );
}

const AppContent: React.FC<{ sidebarOpen: boolean; setSidebarOpen: (open: boolean) => void; }> = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const isAuthRoute = location.pathname === '/' || location.pathname === '/login' || location.pathname === '/signup';

  if (isAuthRoute) {
    return (
      <div className="min-h-screen bg-background text-text dark:bg-dark-background dark:text-dark-text">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <CustomToaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text dark:bg-dark-background dark:text-dark-text">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* FIX: Changed lg:pr-64 to lg:mr-64 for correct RTL layout */}
      <div className="lg:mr-64"> 
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="py-6 pt-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/auctions" element={<Auctions />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/blogs" element={<Blog />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>
      </div>

      <CustomToaster />
    </div>
  );
};

export default App;