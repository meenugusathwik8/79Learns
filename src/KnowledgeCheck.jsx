import React, { useEffect, useState } from "react";
import { Check, RotateCcw, Sparkles, X } from "lucide-react";
import "./KnowledgeCheck.css";

function KnowledgeCheck({ question, questionNumber, totalQuestions }) {
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [hasChecked, setHasChecked] = useState(false);

  const isCorrect = selectedChoice === question.correctIndex;

  useEffect(() => {
    setSelectedChoice(null);
    setHasChecked(false);
  }, [question.prompt]);

  function selectChoice(index) {
    if (hasChecked && index !== selectedChoice) {
      setHasChecked(false);
    }

    setSelectedChoice(index);
  }

  function checkAnswer() {
    if (selectedChoice !== null) {
      setHasChecked(true);
    }
  }

  function tryAgain() {
    setSelectedChoice(null);
    setHasChecked(false);
  }

  return (
    <section
      className="knowledge-check"
      aria-labelledby={`knowledge-check-title-${questionNumber}`}
    >
      <div className="knowledge-check-heading">
        <span><Sparkles size={15} /></span>
        <div>
          <p>QUESTION {questionNumber} OF {totalQuestions}</p>
          <h2 id={`knowledge-check-title-${questionNumber}`}>What did you learn?</h2>
        </div>
      </div>

      <p className="knowledge-question">{question.prompt}</p>

      <div className="knowledge-choices">
        {question.choices.map((choice, index) => {
          let className = "knowledge-choice";

          if (selectedChoice === index) className += " selected";
          if (hasChecked && index === question.correctIndex) className += " correct";
          if (hasChecked && selectedChoice === index && !isCorrect) {
            className += " incorrect";
          }

          return (
            <button
              key={`${index}-${choice}`}
              type="button"
              className={className}
              onClick={() => selectChoice(index)}
              aria-pressed={selectedChoice === index}
            >
              <span className="choice-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{choice}</span>
              {hasChecked && index === question.correctIndex && (
                <Check size={16} />
              )}
              {hasChecked && selectedChoice === index && !isCorrect && (
                <X size={16} />
              )}
            </button>
          );
        })}
      </div>

      {hasChecked && (
        <p className={isCorrect ? "knowledge-feedback correct-text" : "knowledge-feedback"}>
          {isCorrect ? "That’s right! " : "Not quite. "}
          {question.explanation}
        </p>
      )}

      {hasChecked ? (
        <button
          type="button"
          className="knowledge-submit secondary"
          onClick={tryAgain}
        >
          <RotateCcw size={14} /> Try again
        </button>
      ) : (
        <button
          type="button"
          className="knowledge-submit"
          onClick={checkAnswer}
          disabled={selectedChoice === null}
        >
          Check answer
        </button>
      )}
    </section>
  );
}

export default KnowledgeCheck;
