import React, { useEffect, useState } from "react";

function TakeQuiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const fetchQuiz = async () => {
      const response = await fetch("http://localhost:5000/quiz");
      const data = await response.json();
      setQuizzes(data);
    };
    fetchQuiz();
  }, []);

  const handleAnswer = (quizId, option) => {
    setAnswers({ ...answers, [quizId]: option });
  };

  const handleSubmit = () => {
    let score = 0;
    quizzes.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) score++;
    });
    alert(`Your score: ${score}/${quizzes.length}`);
  };

  return (
    <div className="form-container">
      <h2><i className="fa-solid fa-list-check"></i> Take Quiz</h2>
      {quizzes.length === 0 ? (
        <p>No quiz available</p>
      ) : (
        quizzes.map((q) => (
          <div key={q.id} className="quiz-card">
            <p><strong>{q.question}</strong></p>
            {["A", "B", "C", "D"].map((opt) => (
              <label key={opt} className="quiz-option">
                <input
                  type="radio"
                  name={`quiz-${q.id}`}
                  value={opt}
                  checked={answers[q.id] === opt}
                  onChange={() => handleAnswer(q.id, opt)}
                />
                {q[`option${opt}`]}
              </label>
            ))}
          </div>
        ))
      )}
      {quizzes.length > 0 && (
        <button className="btn" onClick={handleSubmit}>Submit</button>
      )}
    </div>
  );
}

export default TakeQuiz;
