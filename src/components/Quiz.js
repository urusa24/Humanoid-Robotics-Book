import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './Quiz.module.css';

/**
 * Quiz component for interactive learning in the Humanoid Robotics Book
 */
const Quiz = ({ title, questions }) => {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (questionIndex, answerIndex) => {
    if (!submitted) {
      const newAnswers = [...answers];
      newAnswers[questionIndex] = answerIndex;
      setAnswers(newAnswers);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetQuiz = () => {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer !== null && answer === questions[index].correctAnswerIndex) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  return (
    <div className={clsx('card', styles.quizContainer)}>
      <div className="card__header">
        <h3>{title}</h3>
      </div>
      <div className="card__body">
        <form onSubmit={handleSubmit}>
          {questions.map((question, qIndex) => (
            <div key={qIndex} className={styles.question}>
              <h4>{qIndex + 1}. {question.question}</h4>
              <ul className={styles.answers}>
                {question.options.map((option, aIndex) => (
                  <li key={aIndex} className={styles.answerItem}>
                    <label className={styles.answerLabel}>
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        checked={answers[qIndex] === aIndex}
                        onChange={() => handleAnswerChange(qIndex, aIndex)}
                        disabled={submitted}
                        className={styles.answerInput}
                      />
                      <span className={styles.answerText}>{option}</span>
                    </label>
                  </li>
                ))}
              </ul>
              {submitted && (
                <div className={clsx(
                  styles.feedback,
                  { [styles.correct]: answers[qIndex] === question.correctAnswerIndex }
                )}>
                  {answers[qIndex] === question.correctAnswerIndex ? (
                    <span className={styles.correctText}>✓ Correct!</span>
                  ) : (
                    <span className={styles.incorrectText}>
                      ✗ Incorrect. The correct answer is: {question.options[question.correctAnswerIndex]}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
          {!submitted ? (
            <button type="submit" className={clsx('button button--primary', styles.submitButton)}>
              Submit Answers
            </button>
          ) : (
            <div className={styles.results}>
              <p>Your score: {calculateScore()}% ({calculateScore()}/100)</p>
              <button onClick={resetQuiz} className={clsx('button button--secondary', styles.resetButton)}>
                Retake Quiz
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Quiz;