import React from "react";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to the Assessment System</h1>
      <p>
        A platform where <strong>teachers</strong> can create quizzes and
        <strong> students</strong> can take them interactively.
      </p>
      <img
        src="https://cdn.pixabay.com/photo/2017/01/31/17/44/quiz-2026120_1280.png"
        alt="Quiz"
        className="home-img"
      />
    </div>
  );
}

export default Home;
