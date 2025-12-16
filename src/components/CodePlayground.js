import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './CodePlayground.module.css';

export default function CodePlayground({ initialCode, language = 'javascript', title = 'Interactive Code Playground' }) {
  const [code, setCode] = useState(initialCode || '');
  const [output, setOutput] = useState('');

  const handleRun = () => {
    try {
      // In a real implementation, this would execute the code in a safe sandbox
      // For security reasons, actual code execution in browsers is limited
      // This would need to connect to a backend service for safe execution
      let output = executeCodeSafely(code, language);
      setOutput(output);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  const handleReset = () => {
    setCode(initialCode || '');
    setOutput('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    alert('Code copied to clipboard!');
  };

  // Simulated execution function - in reality, this would connect to a backend service
  const executeCodeSafely = (code, lang) => {
    // For a real implementation, this function would send the code to a backend service
    // that runs it in a secure sandbox environment
    return `Simulated execution of ${lang} code. In a real implementation, this would connect to a secure execution environment.\n\nInput code length: ${code.length} characters`;
  };

  return (
    <div className={clsx('margin-vert--md', styles.codePlayground)}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.controls}>
          <button
            className={clsx('button button--sm button--outline button--primary', styles.controlButton)}
            onClick={handleRun}
          >
            Run
          </button>
          <button
            className={clsx('button button--sm button--outline button--secondary', styles.controlButton)}
            onClick={handleCopy}
          >
            Copy
          </button>
          <button
            className={clsx('button button--sm button--outline button--info', styles.controlButton)}
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
      <textarea
        className={clsx('code', styles.codeEditor)}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows="10"
        spellCheck="false"
      />
      <div className={styles.output}>
        <h4>Output:</h4>
        <div className={styles.outputContent}>
          {output || 'Output will appear here after running the code...'}
        </div>
      </div>
    </div>
  );
}