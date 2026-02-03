function QuestionPage({ question, onAnswer, feedback, score, wrongAttempts, hint, onHint, showHint, hintsRemaining }) {
  const canUseHint = !showHint && hintsRemaining > 0 && score >= 5;

  return (
    <div className="options">
      <h2>{question.text}</h2>

      {question.options.map((option, index) => (
        <button
          key={index}
          onClick={() => onAnswer(index)}
          disabled={feedback !== null}
        >
          {option}
        </button>
      ))}

      {feedback && <p>{feedback === "correct" ? "Correct!" : "Wrong!"}</p>}

    
      {showHint && hint && (
        <div className="hint-box">
          <p className="hint-text">Hint: {hint}</p>
        </div>
      )}

      <div className="stats-container">
        <div className="game-info">
          <h2 className="score-display">Score: <span className="score-value">{score}</span></h2>
          <h3 className="attempts-display">Attempts: <span className="attempts-value">{wrongAttempts}/3</span></h3>
          <p className="hints-left">Hints Left: <span className="hints-value">{hintsRemaining}</span></p>
        </div>

        {hintsRemaining > 0 ? (
          <button 
            className="hint-btn"
            onClick={onHint}
            disabled={!canUseHint || showHint}
          >
            {showHint ? "Hint Used" : `Get Hint (5 points)`}
          </button>
        ) : (
          <p className="no-hints-msg">No hints remaining</p>
        )}

 
        {hintsRemaining > 0 && score < 5 && !showHint && (
          <p className="points-warning">Need 5 points for a hint</p>
        )}
      </div>
    </div>
  );
}
export default QuestionPage;
