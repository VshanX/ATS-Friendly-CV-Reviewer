import ResumeUploader from "./components/ResumeUploader";

function App() {
  return (
    <>
      {/* Hero Section with Animated Background */}
      <div className="hero-container">
        <div className="hero-background">
          <div className="hero-shape hero-shape-1"></div>
          <div className="hero-shape hero-shape-2"></div>
          <div className="hero-shape hero-shape-3"></div>
          <div className="hero-shape hero-shape-4"></div>
        </div>
        
        <h1 className="hero-title">AI-Powered Resume Analysis</h1>
        <p className="hero-subtitle">Get instant ATS feedback and actionable improvements</p>
        
        <div className="hero-stats">
          <div className="hero-stat-item">
            <span className="hero-stat-number">98%</span>
            <span className="hero-stat-label">Accuracy</span>
          </div>
          <div className="hero-stat-item">
            <span className="hero-stat-number">5k+</span>
            <span className="hero-stat-label">Resumes Analyzed</span>
          </div>
          <div className="hero-stat-item">
            <span className="hero-stat-number">24/7</span>
            <span className="hero-stat-label">Availability</span>
          </div>
        </div>
      </div>

      <div className="app-container">
        <div className="card resume-card">
          <div className="app-header">
            <div className="app-branding">
              <svg className="app-logo" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6H16V4C16 2.89 15.11 2 14 2H10C8.89 2 8 2.89 8 4V6H4C2.89 6 2 6.89 2 8V19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM10 4H14V6H10V4ZM20 19H4V17H20V19ZM20 14H4V8H8V10H10V8H14V10H16V8H20V14Z" fill="currentColor"/>
              </svg>
              <span className="app-name">ResumeAI</span>
            </div>
            <div className="app-actions">
              <button className="btn btn-outline-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 6V18M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                New Resume
              </button>
            </div>
          </div>
          
          <div className="card-body">
            <ResumeUploader />
          </div>
          
          <div className="app-footer">
            <p className="footer-text">Powered by advanced AI to help you land your dream job</p>
          </div>
        </div>
      </div>
      
      <footer className="main-footer">
        <div className="container">
          <div className="footer-content">
            <p>© 2025 ResumeAI. All rights reserved.</p>
            <div className="footer-links">
              <a href="#" className="footer-link">Privacy</a>
              <a href="#" className="footer-link">Terms</a>
              <a href="#" className="footer-link">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App
