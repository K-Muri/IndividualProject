import { useState } from "react";
import StartPage from "./firstPage";
import QuestionPage from "./questionPage";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [hintsRemaining, setHintsRemaining] = useState(3);
  const [hintCost] = useState(5);

  const restartGame = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setScore(0);
    setWrongAttempts(0);
    setFeedback(null);
    setShowHint(false);
    setHintsRemaining(3);
  };


  const useHint = () => {
    if (hintsRemaining > 0 && score >= hintCost && !showHint) {
      setScore((prev) => prev - hintCost);
      setShowHint(true);
      setHintsRemaining((prev) => prev - 1);
    } else if (showHint) {
      setFeedback("You already used a hint for this question!");
      setTimeout(() => setFeedback(null), 1000);
    } else if (hintsRemaining <= 0) {
      setFeedback("No hints remaining!");
      setTimeout(() => setFeedback(null), 1000);
    } else if (score < hintCost) {
      setFeedback(`Need ${hintCost} points for a hint!`);
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const questions = [
    {
      text: "What can you catch but not throw?",
      options: ["A Ball", "A Cold", "A Fish", "A Train"],
      correctIndex: 1,
      hint: "It's something that often makes you sneeze.",
    },
    {
      text: "What gets wetter the more it dries?",
      options: ["A Sponge", "A Towel", "Rain", "A River"],
      correctIndex: 1,
      hint: "You use it after bathing or showering.",
    },
    {
      text: "What has keys but can't open locks?",
      options: ["Piano", "Map", "Clock", "Door"],
      correctIndex: 0,

      hint: "Musicians play this instrument.",
    },
    {
      text: "What runs but never walks?",
      options: ["a Car", "a river", "a Dog", "Wind"],
      correctIndex: 1,
      hint: "Water flows through it.",
    },
    {
      text: "What has a face and two hands but no arms or legs?",
      options: ["Clock", "Person", "Robot", "Book"],
      correctIndex: 0,
      
      hint: "It helps you know what time it is.",
    },
  ];

  const handleAnswer = (selectedIndex) => {
    const correctIndex = questions[currentQuestion].correctIndex;

    if (selectedIndex === correctIndex) {
      setScore((currentScore) => currentScore + 10);
      setFeedback("correct");
      setWrongAttempts(0);

      setTimeout(() => {
        setFeedback(null);
        setShowHint(false);
        setCurrentQuestion((prev) => prev + 1);
      }, 100);
    } else {
      setScore((prev) => Math.max(prev - 5, 0));
      setFeedback("wrong");

      setWrongAttempts((prev) => {
        const newWrongAttempts = prev + 1;

        if (newWrongAttempts >= 3) {
          setTimeout(() => {
            setScreen("start");
            setScore(0);
            setCurrentQuestion(0);
            setWrongAttempts(0);
            setFeedback(null);
            setShowHint(false);
          }, 500);
        } else {
          setTimeout(() => setFeedback(null), 1000);
        }

        return newWrongAttempts;
      });
    }
  };

  return (
    <div className="app">
      <div className="content-box">
        {screen === "start" && (
          <StartPage onLoad={() => setScreen("question")} />
        )}

        {screen === "question" && currentQuestion < questions.length && (
          <QuestionPage
            question={questions[currentQuestion]}
            onAnswer={handleAnswer}
            feedback={feedback}
            score={score}
            wrongAttempts={wrongAttempts}
            showHint={showHint}
            hint={questions[currentQuestion]?.hint}
            onHint={useHint}
            hintsRemaining={hintsRemaining}
          />
        )}

        {currentQuestion >= questions.length && (
          <div className="end-screen">
            <div>
              <h2>
                You've reached the current end!
                <br></br> Final Score: {score}
              </h2>
              <button onClick={restartGame}>Restart Game</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
