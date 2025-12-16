import React, { useState } from 'react';
import clsx from 'clsx';

export default function Assignment({ 
  title = 'Practical Assignment', 
  description, 
  objectives, 
  submissionRequirements,
  submissionCallback 
}) {
  const [submissionText, setSubmissionText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionDate, setSubmissionDate] = useState(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (submissionText.trim() === '') {
      alert('Please provide your solution before submitting.');
      return;
    }
    
    if (submissionCallback) {
      submissionCallback(submissionText);
    }
    
    setIsSubmitted(true);
    setSubmissionDate(new Date());
  };
  
  const handleReset = () => {
    if (isSubmitted) {
      setIsSubmitted(false);
      setSubmissionDate(null);
    }
    setSubmissionText('');
  };
  
  return (
    <div className={clsx('margin-vert--lg', 'assignment-container')}>
      <div className="assignment-header">
        <h3 className="assignment-title">{title}</h3>
        {isSubmitted && (
          <div className="assignment-status submitted">
            Submitted on {submissionDate.toLocaleDateString()}
          </div>
        )}
      </div>
      
      <div className="assignment-description">
        {description}
      </div>
      
      {objectives && objectives.length > 0 && (
        <div className="assignment-objectives">
          <h4>Learning Objectives:</h4>
          <ul>
            {objectives.map((objective, index) => (
              <li key={index}>{objective}</li>
            ))}
          </ul>
        </div>
      )}
      
      <div className="assignment-content">
        <form onSubmit={handleSubmit}>
          <div className="assignment-instructions">
            <h4>Instructions:</h4>
            <p>Complete the assignment and submit your solution in the text area below.</p>
          </div>
          
          {submissionRequirements && submissionRequirements.length > 0 && (
            <div className="submission-requirements">
              <h4>Submission Requirements:</h4>
              <ul>
                {submissionRequirements.map((requirement, index) => (
                  <li key={index}>{requirement}</li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="solution-input">
            <h4>Your Solution:</h4>
            <textarea
              value={submissionText}
              onChange={(e) => setSubmissionText(e.target.value)}
              placeholder="Type your solution here..."
              rows="10"
              disabled={isSubmitted}
              className="solution-textarea"
            />
          </div>
          
          <div className="assignment-actions">
            <button 
              type="button"
              className="button button--secondary button--sm"
              onClick={handleReset}
              disabled={isSubmitted && submissionText === ''}
            >
              Reset
            </button>
            
            {!isSubmitted && (
              <button 
                type="submit"
                className="button button--primary button--sm"
              >
                Submit Assignment
              </button>
            )}
          </div>
        </form>
      </div>
      
      {isSubmitted && (
        <div className="assignment-submitted-content">
          <h4>Submission Received</h4>
          <p>Your assignment has been successfully submitted.</p>
          <div className="submitted-solution">
            <h5>Your Solution:</h5>
            <pre className="submitted-solution-text">{submissionText}</pre>
          </div>
        </div>
      )}
    </div>
  );
}