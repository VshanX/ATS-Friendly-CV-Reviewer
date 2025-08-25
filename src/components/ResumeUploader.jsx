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
  const [step, setStep] = useState(1); // 1: Upload, 2: Results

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
        // Move to results step after successful analysis
        setStep(2);
      }
    } catch (err) {
      setError("Something went wrong! " + err.message);
    }
    setLoading(false);
  }

  // Reset and start a new analysis
  const handleNewResume = () => {
    setResumeFile(null);
    setParsed(null);
    setReview(null);
    setScoreAnalysis(null);
    setError("");
    setStep(1);
  };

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
      {step === 1 ? (
        <div className="uploader-step">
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
              {resumeFile ? (
                <div className="file-selected-container">
                  <svg className="file-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 2V8H20" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 13H8" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 17H8" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 9H9H8" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="file-name">{resumeFile.name}</h3>
                  <div className="file-status">
                    <span className="file-status-dot"></span>
                    Ready for analysis
                  </div>
                </div>
              ) : (
                <div className="upload-content">
                  <svg className="upload-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M17 8L12 3L7 8" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 3V15" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="upload-title">Drop your resume here</h3>
                  <p className="upload-subtitle">or click to browse files</p>
                  <div className="upload-formats">
                    <span className="format-badge">PDF</span>
                    <span className="format-badge">DOCX</span>
                  </div>
                </div>
              )}
              <div className="upload-border-animation"></div>
            </div>

            <input
              id="fileInput"
              type="file"
              accept=".pdf,.docx"
              onChange={e => setResumeFile(e.target.files[0])}
              style={{ display: 'none' }}
            />

            {/* Upload Button */}
            <div className="upload-actions">
              <button 
                type="submit" 
                className={`btn btn-spacex btn-lg ${!resumeFile ? 'btn-disabled' : ''}`}
                disabled={loading || !resumeFile}
              >
                {loading ? (
                  <>
                    <div className="loading-container">
                      <span className="loading-spinner"></span>
                      <span className="loading-text">Analyzing Resume</span>
                      <span className="loading-dots">
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6H16V4C16 2.89 15.11 2 14 2H10C8.89 2 8 2.89 8 4V6H4C2.89 6 2 6.89 2 8V19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM10 4H14V6H10V4ZM20 19H4V8H20V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Analyze Resume
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="results-step">
          <div className="results-header">
            <div className="results-title-group">
              <h2>Resume Analysis Complete</h2>
              <div className="results-subtitle">
                Review your analysis and make improvements to enhance your resume's effectiveness
              </div>
            </div>
            <button className="btn btn-outline-primary btn-new-resume" onClick={handleNewResume}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 8L15 12H18C18 15.31 15.31 18 12 18C10.99 18 10.03 17.75 9.2 17.3L7.74 18.76C8.97 19.54 10.43 20 12 20C16.42 20 20 16.42 20 12H23L19 8ZM6 12C6 8.69 8.69 6 12 6C13.01 6 13.97 6.25 14.8 6.7L16.26 5.24C15.03 4.46 13.57 4 12 4C7.58 4 4 7.58 4 12H1L5 16L9 12H6Z" fill="currentColor"/>
              </svg>
              New Resume
            </button>
          </div>
          
          <div className="results-tabs">
            <div className="tab active">Analysis Results</div>
            <div className="tab">Improvement Tips</div>
            <div className="tab">ATS Compatibility</div>
          </div>

          <div className="analysis-container">
            {/* Score Analysis */}
            {scoreAnalysis && (
              <div className="score-card card">
                <div className="score-header">
                  <h3 className="score-title">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 21H4C3.44772 21 3 20.5523 3 20V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 14.5L11 10.5L15.5 15L19 11.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Resume Score Analysis
                  </h3>
                  <p className="score-subtitle">Quantitative assessment of your resume's effectiveness</p>
                </div>
                
                <div className="score-body">
                  {typeof scoreAnalysis === 'string' ? (
                    <div className="score-analysis">
                      {scoreAnalysis.split('\n')
                        .filter(line => line.match(/Overall|TOTAL|Impact|Score|\//) && line.match(/\d+/))
                        .map((line, index) => {
                          const label = line.replace(/^[\s*-]+/, '')
                                          .split(':')[0]
                                          .trim();
                          
                          const valueMatch = line.match(/(\d+)\/(\d+)|(\d+)%/);
                          let score = 0;
                          let maxScore = 100;
                          let displayValue = "N/A";
                          
                          if (valueMatch) {
                            if (valueMatch[1] && valueMatch[2]) {
                              score = parseInt(valueMatch[1]);
                              maxScore = parseInt(valueMatch[2]);
                              displayValue = `${score}/${maxScore}`;
                            } else if (valueMatch[3]) {
                              score = parseInt(valueMatch[3]);
                              displayValue = `${score}%`;
                            }
                          }
                          
                          const percentage = maxScore ? (score / maxScore) * 100 : score;
                          const color = percentage >= 70 ? 'var(--accent-success)' : 
                                      percentage >= 50 ? 'var(--accent-warning)' : 
                                      'var(--accent-danger)';
                          
                          return (
                            <div className="score-row" key={index}>
                              <div className="score-label">{label}</div>
                              <div className="score-value">
                                <div className="score-number" style={{ color }}>{displayValue}</div>
                                <div className="score-bar-container">
                                  <div 
                                    className="score-bar" 
                                    style={{ 
                                      width: `${percentage}%`, 
                                      backgroundColor: color
                                    }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      }
                    </div>
                  ) : (
                    <div className="score-analysis">
                      {Object.entries(scoreAnalysis).map(([category, value], index) => {
                        const label = category
                          .replace(/([A-Z])/g, ' $1')
                          .replace(/^./, str => str.toUpperCase());
                        
                        let score = 0;
                        let maxScore = 100;
                        let displayValue = "N/A";
                        
                        if (typeof value === 'number') {
                          score = value;
                          displayValue = value <= 10 ? `${value}/10` : `${value}%`;
                          maxScore = value <= 10 ? 10 : 100;
                        } else if (typeof value === 'string') {
                          const match = value.match(/(\d+)\/(\d+)|(\d+)%/);
                          if (match) {
                            if (match[1] && match[2]) {
                              score = parseInt(match[1]);
                              maxScore = parseInt(match[2]);
                              displayValue = `${score}/${maxScore}`;
                            } else if (match[3]) {
                              score = parseInt(match[3]);
                              displayValue = `${score}%`;
                            }
                          } else {
                            displayValue = value;
                          }
                        }
                        
                        const percentage = maxScore ? (score / maxScore) * 100 : score;
                        const color = percentage >= 70 ? 'var(--accent-success)' : 
                                    percentage >= 50 ? 'var(--accent-warning)' : 
                                    'var(--accent-danger)';
                        
                        return (
                          <div className="score-row" key={index}>
                            <div className="score-label">{label}</div>
                            <div className="score-value">
                              <div className="score-number" style={{ color }}>{displayValue}</div>
                              <div className="score-bar-container">
                                <div 
                                  className="score-bar" 
                                  style={{ 
                                    width: `${percentage}%`, 
                                    backgroundColor: color
                                  }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  <div className="summary-box">
                    <div className="summary-label">Executive Summary</div>
                    <p className="summary-content">
                      Your resume shows potential but needs improvement in key areas.
                      Focus on enhancing the highlighted sections for better ATS compatibility.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Parsed Resume Preview */}
            {parsed && (
              <div className="card parsed-card">
                <div className="score-header">
                  <h3 className="score-title">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 5V19H5V5H19ZM21 3H3V21H21V3ZM17 17H7V16H17V17ZM17 15H7V14H17V15ZM17 12H7V7H17V12Z" fill="currentColor"/>
                    </svg>
                    Parsed Resume Content
                  </h3>
                  <p className="score-subtitle">Content extracted from your resume document</p>
                </div>

                <div className="score-body parsed-content">
                  <div className="parsed-header">
                    <div className="parsed-info">Document Preview</div>
                    <div className="parsed-count">{parsed.text.length} characters</div>
                  </div>
                  
                  <div className="parsed-text">
                    {parsed.text}
                  </div>
                </div>
              </div>
            )}

            {/* AI Review Feedback */}
            {review && (
              <div className="card review-card">
                <div className="score-header">
                  <h3 className="score-title">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12 11H8V13H12V16L16 12L12 8V11Z" fill="currentColor"/>
                    </svg>
                    AI Review Feedback
                  </h3>
                  <p className="score-subtitle">Detailed analysis and improvement suggestions</p>
                </div>
                
                <div className="score-body">
                  <div className="review-content">
                    {typeof review === 'string' ? (
                      <div className="review-sections">
                        {review.split('\n').map((line, index) => {
                          // Remove asterisks/stars from the beginning of lines
                          const cleanedLine = line.replace(/^\s*\*+\s*|\s*\*+\s*$/, '');
                          
                          // Handle section headers
                          if (cleanedLine.match(/^\*{2}[A-Z\s]+\*{2}/) || cleanedLine.match(/^[A-Z][A-Z\s]+:/) || 
                              cleanedLine.startsWith('#') || cleanedLine.match(/^[A-Z\s]+:$/)) {
                            const headerText = cleanedLine
                              .replace(/^\*{2}([^*]+)\*{2}/, '$1')
                              .replace(/^#\s*/, '')
                              .replace(/:\s*$/, '');
                            
                            return (
                              <h4 key={index} className="review-section-header">
                                {headerText.match(/assessment|overall/i) ? '📊' :
                                headerText.match(/ats|compatibility/i) ? '🔍' :
                                headerText.match(/strength|strong/i) ? '💪' : 
                                headerText.match(/weak|improv/i) ? '⚠️' : 
                                headerText.match(/recommend|suggest|action/i) ? '✅' : 
                                headerText.match(/summar|conclus|score/i) ? '📝' : ''}
                                {headerText}
                              </h4>
                            );
                          } 
                          // Handle bullet points
                          else if (cleanedLine.match(/^[\s-]*•/) || cleanedLine.match(/^[\s-]*-/)) {
                            return (
                              <div key={index} className="review-bullet">
                                <span className="bullet-marker">•</span>
                                <p>{cleanedLine.replace(/^[\s-]*•\s*|^[\s-]*-\s*/, '')}</p>
                              </div>
                            );
                          }
                          // Special formatting for score lines
                          else if (cleanedLine.match(/\d+\/\d+|score|impact/i)) {
                            const scoreMatch = cleanedLine.match(/(\d+)\/(\d+)/);
                            if (scoreMatch) {
                              const score = parseInt(scoreMatch[1]);
                              const maxScore = parseInt(scoreMatch[2]);
                              const percentage = (score / maxScore) * 100;
                              const color = percentage >= 70 ? 'var(--accent-success)' : 
                                          percentage >= 50 ? 'var(--accent-warning)' : 
                                          'var(--accent-danger)';
                              
                              // Extract the label (everything before the score)
                              const label = cleanedLine.split(':')[0].replace(/^-\s*/, '');
                              
                              return (
                                <div key={index} className="review-score-item">
                                  <div className="review-score-label">{label}:</div>
                                  <div className="review-score-value">
                                    <span style={{ color }}>{scoreMatch[0]}</span>
                                    <div className="score-bar-container">
                                      <div 
                                        className="score-bar" 
                                        style={{ 
                                          width: `${percentage}%`, 
                                          backgroundColor: color
                                        }}
                                      ></div>
                                    </div>
                                  </div>
                                </div>
                              );
                            }
                          }
                          // Regular text (with asterisks already removed)
                          else if (cleanedLine.trim()) {
                            return (
                              <p key={index} className={
                                cleanedLine.includes('TIP:') ? 'review-tip' : 
                                cleanedLine.includes('NOTE:') ? 'review-note' : 
                                'review-text'
                              }>
                                {cleanedLine}
                              </p>
                            );
                          }
                          // Empty line
                          return <div key={index} className="review-spacer"></div>;
                        })}
                      </div>
                    ) : (
                      <pre className="review-json">
                        {JSON.stringify(review, null, 2)}
                      </pre>
                    )}
                    
                    <div className="action-box">
                      <div className="action-label">NEXT STEPS</div>
                      <ul className="action-steps">
                        <li>Apply these recommendations to improve your resume's impact</li>
                        <li>Quantify achievements where possible with specific metrics</li>
                        <li>Tailor your resume for each job application</li>
                        <li>Upload your revised resume for another review</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="alert alert-error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM11 15H13V17H11V15ZM11 7H13V13H11V7Z" fill="currentColor"/>
          </svg>
          {error}
        </div>
      )}
    </div>
  );
}
