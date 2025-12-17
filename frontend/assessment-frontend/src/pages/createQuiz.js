// import React, { useState } from "react";

// function CreateQuiz() {
//   const [question, setQuestion] = useState("");
//   const [optionA, setOptionA] = useState("");
//   const [optionB, setOptionB] = useState("");
//   const [optionC, setOptionC] = useState("");
//   const [optionD, setOptionD] = useState("");
//   const [correctAnswer, setCorrectAnswer] = useState("A");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const quiz = { question, optionA, optionB, optionC, optionD, correctAnswer };
//     const response = await fetch("http://localhost:5000/quiz/create", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(quiz),
//     });
//     const data = await response.json();
//     alert(data.message);
//     setQuestion("");
//     setOptionA("");
//     setOptionB("");
//     setOptionC("");
//     setOptionD("");
//   };

//   return (
//     <div className="form-container">
//       <h2><i className="fa-solid fa-pen"></i> Create Quiz</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <i className="fa-solid fa-question"></i>
//           <input
//             type="text"
//             placeholder="Enter Question"
//             value={question}
//             onChange={(e) => setQuestion(e.target.value)}
//             required
//           />
//         </div>
//         {[["A", optionA, setOptionA], ["B", optionB, setOptionB], ["C", optionC, setOptionC], ["D", optionD, setOptionD]].map(([label, value, setter]) => (
//           <div className="input-group" key={label}>
//             <i className="fa-solid fa-circle-dot"></i>
//             <input
//               type="text"
//               placeholder={`Option ${label}`}
//               value={value}
//               onChange={(e) => setter(e.target.value)}
//               required
//             />
//           </div>
//         ))}
//         <div className="input-group">
//           <i className="fa-solid fa-check"></i>
//           <select value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value)}>
//             <option value="A">Correct Answer: A</option>
//             <option value="B">Correct Answer: B</option>
//             <option value="C">Correct Answer: C</option>
//             <option value="D">Correct Answer: D</option>
//           </select>
//         </div>
//         <button type="submit" className="btn">Save Question</button>
//       </form>
//     </div>
//   );
// }

// export default CreateQuiz;


import React, { useState } from "react";

function CreateQuiz() {
  const [topic, setTopic] = useState("");
  const [numberOfQuestions, setNumberOfQuestions] = useState(1);
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Handle AI generation
  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setGeneratedQuestions([]);

    try {
      const response = await fetch("http://localhost:5000/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, numberOfQuestions }),
      });

      const data = await response.json();
      setGeneratedQuestions([data.question]); // For now, AI returns 1 question string
    } catch (error) {
      console.error("Error generating quiz:", error);
      alert("Failed to generate quiz from AI");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle manual saving to database
  const handleSave = async (e) => {
    e.preventDefault();
    const quiz = { question: generatedQuestions[0] }; // Simplified for now
    const response = await fetch("http://localhost:5000/api/quiz/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quiz),
    });
    const data = await response.json();
    alert(data.message);
  };

  return (
    <div className="form-container">
      <h2>
        <i className="fa-solid fa-pen"></i> Create Quiz (AI + Manual)
      </h2>

      {/* 🔹 Step 1: Ask ChatGPT to generate questions */}
      <form onSubmit={handleGenerate}>
        <div className="input-group">
          <i className="fa-solid fa-lightbulb"></i>
          <input
            type="text"
            placeholder="Enter Topic (e.g. JavaScript basics)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <i className="fa-solid fa-hashtag"></i>
          <input
            type="number"
            placeholder="Number of questions"
            value={numberOfQuestions}
            onChange={(e) => setNumberOfQuestions(e.target.value)}
            min="1"
            max="10"
          />
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Generating..." : "Generate with AI"}
        </button>
      </form>

      {/* 🔹 Step 2: Show generated question(s) */}
      {generatedQuestions.length > 0 && (
        <div className="generated-section">
          <h3>Generated Questions:</h3>
          {generatedQuestions.map((q, index) => (
            <div key={index} className="question-box">
              <p>{q}</p>
            </div>
          ))}

          <button className="btn" onClick={handleSave}>
            Save to Database
          </button>
        </div>
      )}
    </div>
  );
}

export default CreateQuiz;
