import { useState } from "react";
import { uploadResume, getReview } from "../services/api";

export default function ResumeUploader() {
  const [resumeFile, setResumeFile] = useState(null);
  const [parsed, setParsed] = useState(null);
  const [review, setReview] = useState(null);
  const [scoreAnalysis, setScoreAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  async function handleUpload(e) {
    e.preventDefault();
    setError("");
    setParsed(null);
    setReview(null);
    setScoreAnalysis(null);
    if (!resumeFile) {
      setError("Please select a file.");
      return;
    }
    setLoading(true);
    try {
      const parsedResult = await uploadResume(resumeFile);
      if (parsedResult.error) {
        setError(parsedResult.error);
        setLoading(false);
        return;
      }
      setParsed(parsedResult.parsed_resume);

      const reviewResult = await getReview(parsedResult.parsed_resume);
      if (reviewResult.error) {
        setError(reviewResult.error);
      } else {
        // Handle the enhanced response structure
        if (reviewResult.feedback) {
          setReview(reviewResult.feedback);
        }
        if (reviewResult.score_analysis) {
          setScoreAnalysis(reviewResult.score_analysis);
        }
      }
    } catch (err) {
      setError("Something went wrong! " + err.message);
    }
    setLoading(false);
  }

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      setResumeFile(files[0]);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpload}>
        {/* File Upload Area */}
        <div
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput').click()}
        >
          <div style={{ position: 'relative', zIndex: 1 }}>
            {resumeFile ? (
              <div>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                <h3 style={{ color: 'var(--ocean-blue)', fontWeight: '600', marginBottom: '0.5rem' }}>
                  {resumeFile.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  File selected! Click upload to analyze.
                </p>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📤</div>
                <h3 style={{ color: 'var(--ocean-blue)', fontWeight: '600', marginBottom: '0.5rem' }}>
                  Drop your resume here
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  or click to browse files
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  Supports PDF and DOCX files
                </p>
              </div>
            )}
          </div>
        </div>

        <input
          id="fileInput"
          type="file"
          accept=".pdf,.docx"
          onChange={e => setResumeFile(e.target.files[0])}
          style={{ display: 'none' }}
        />

        {/* Upload Button */}
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading || !resumeFile}
            style={{ 
              opacity: (loading || !resumeFile) ? 0.6 : 1,
              cursor: (loading || !resumeFile) ? 'not-allowed' : 'pointer',
              width: '100%',
              maxWidth: '300px'
            }}
          >
            {loading ? 'Analyzing...' : 'Upload & Review'}
          </button>
        </div>
      </form>

      {/* Loading Animation */}
      {loading && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <div className="loading-spinner"></div>
          <p style={{ 
            marginTop: '1rem', 
            color: 'var(--ocean-blue)', 
            fontWeight: '500',
            animation: 'pulse 2s infinite'
          }}>
            AI is analyzing your resume...
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '12px',
          color: '#dc2626',
          textAlign: 'center',
          animation: 'fadeInUp 0.5s ease-out'
        }}>
          <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>⚠️</span>
          {error}
        </div>
      )}

      {/* Parsed Resume Preview */}
      {parsed && (
        <div style={{
          marginTop: '2rem',
          padding: '0',
          backgroundColor: 'transparent',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          {/* Header Card */}
          <div style={{
            background: 'linear-gradient(135deg, var(--ocean-blue) 0%, var(--ocean-blue-light) 100%)',
            color: 'var(--off-white)',
            padding: '1.5rem 2rem',
            borderRadius: '16px 16px 0 0',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '100px',
              height: '100px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              transform: 'translate(30px, -30px)'
            }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ 
                margin: 0,
                fontWeight: '700', 
                fontSize: '1.3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>✅</span>
                Resume Successfully Parsed
              </h3>
              <p style={{
                margin: '0.5rem 0 0 0',
                opacity: 0.9,
                fontSize: '0.95rem'
              }}>
                Your resume has been extracted and is ready for AI analysis
              </p>
            </div>
          </div>

          {/* Content Card */}
          <div style={{
            backgroundColor: 'var(--off-white)',
            border: '1px solid rgba(56, 189, 248, 0.2)',
            borderTop: 'none',
            borderRadius: '0 0 16px 16px',
            padding: '0',
            boxShadow: '0 10px 25px rgba(0, 105, 148, 0.1)',
            overflow: 'hidden'
          }}>
            {/* Preview Header */}
            <div style={{
              padding: '1rem 2rem',
              backgroundColor: 'var(--off-white-secondary)',
              borderBottom: '1px solid rgba(56, 189, 248, 0.15)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{
                color: 'var(--ocean-blue)',
                fontWeight: '600',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                📄 Document Preview
              </span>
              <span style={{
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
                background: 'rgba(56, 189, 248, 0.1)',
                padding: '0.25rem 0.75rem',
                borderRadius: '12px'
              }}>
                {parsed.text.length} characters
              </span>
            </div>

            {/* Text Content */}
            <div style={{
              maxHeight: '250px',
              overflow: 'auto',
              padding: '1.5rem 2rem',
              backgroundColor: 'var(--off-white)',
              fontSize: '0.9rem',
              lineHeight: '1.6',
              color: 'var(--text-primary)',
              whiteSpace: 'pre-wrap',
              fontFamily: "'Monaco', 'Menlo', 'Ubuntu Mono', monospace",
              background: `
                linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.02) 50%, transparent 100%),
                repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(56, 189, 248, 0.03) 20px, rgba(56, 189, 248, 0.03) 21px)
              `
            }}>
              {parsed.text}
            </div>

            {/* Footer */}
            <div style={{
              padding: '1rem 2rem',
              backgroundColor: 'var(--off-white-secondary)',
              borderTop: '1px solid rgba(56, 189, 248, 0.15)',
              textAlign: 'center'
            }}>
              <span style={{
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
                fontStyle: 'italic'
              }}>
                ✨ Ready for AI-powered analysis and feedback
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Resume Score Analysis */}
      {scoreAnalysis && (
        <div style={{
          marginTop: '2rem',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          {/* Header Card */}
          <div style={{
            background: 'linear-gradient(135deg, var(--ocean-blue) 0%, var(--ocean-blue-light) 100%)',
            color: 'var(--off-white)',
            padding: '1.5rem 2rem',
            borderRadius: '16px 16px 0 0',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '100px',
              height: '100px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              transform: 'translate(30px, -30px)'
            }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ 
                margin: 0,
                fontWeight: '700', 
                fontSize: '1.3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>✅</span>
                Resume Score Analysis
              </h3>
            </div>
          </div>
          
          {/* Content */}
          <div className="feedback" style={{ borderRadius: '0 0 16px 16px', marginTop: 0 }}>
            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
              {typeof scoreAnalysis === 'string' ? scoreAnalysis : JSON.stringify(scoreAnalysis, null, 2)}
            </pre>
          </div>
        </div>
      )}
      
      {/* AI Review Feedback */}
      {review && (
        <div style={{
          marginTop: '2rem',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          {/* Header Card */}
          <div style={{
            background: 'linear-gradient(135deg, var(--ocean-blue) 0%, var(--ocean-blue-light) 100%)',
            color: 'var(--off-white)',
            padding: '1.5rem 2rem',
            borderRadius: '16px 16px 0 0',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '100px',
              height: '100px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              transform: 'translate(30px, -30px)'
            }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ 
                margin: 0,
                fontWeight: '700', 
                fontSize: '1.3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>🧠</span>
                AI Review Feedback
              </h3>
            </div>
          </div>
          
          {/* Content */}
          <div className="feedback" style={{ borderRadius: '0 0 16px 16px', marginTop: 0 }}>
            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
              {typeof review === 'string' ? review : JSON.stringify(review, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

