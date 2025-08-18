import ResumeUploader from "./components/ResumeUploader";

function App() {
  return (
    <>
      {/* Floating Particles */}
      <div className="floating-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="app-container">
        <h1>AI Powered Resume Reviewer</h1>
        <ResumeUploader />
      </div>
    </>
  );
}

export default App
