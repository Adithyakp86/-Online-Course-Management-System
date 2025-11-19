import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Courses from './pages/Courses';
import Students from './pages/Students';
import Footer from './components/Footer';
import { ThemeProvider, useTheme } from './ThemeContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}

function AppContent() {
  return (
    <Router>
      <div className="min-vh-100">
        <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              📚 Course Management System
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/courses">
                    📖 Courses
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/students">
                    👨‍🎓 Students
                  </Link>
                </li>
                <li className="nav-item ms-3">
                  <ThemeToggle />
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={
            <div className="container mt-4">
              <div className="welcome-section text-center">
                <h1 className="display-4 mb-4">🎓 Welcome to Course Management System</h1>
                <p className="lead mb-4">Manage your courses and students efficiently with our modern platform</p>
                <div className="mt-4">
                  <Link to="/courses" className="btn btn-custom-primary btn-lg me-3">
                    📖 Manage Courses
                  </Link>
                  <Link to="/students" className="btn btn-custom-success btn-lg">
                    👨‍🎓 Manage Students
                  </Link>
                </div>
              </div>
            </div>
          } />
          <Route path="/courses" element={<Courses />} />
          <Route path="/students" element={<Students />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
