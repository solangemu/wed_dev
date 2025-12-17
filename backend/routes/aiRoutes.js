const express = require("express");
const OpenAI = require("openai");
const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// ✅ Generate quiz question
router.post("/generate", async (req, res) => {
  const { topic, numberOfQuestions = 1 } = req.body; 

  try {
    const response = await client.chat.completions.create({
      model:  "gpt-3.5-turbo",
      messages: [
        { role: "user", content: `Generate 1 multiple-choice quiz question on: ${topic}` }
      ]
    });

    res.json({ question: response.choices[0].message.content });
  } catch (err) {
    console.log("AI Error:", err);
    res.status(500).json({ message: "AI generation failed" });
  }
});

// // module.exports = router;
// const express = require("express");
// const OpenAI = require("openai");
// const router = express.Router();

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY
// });

// // ✅ Generate multiple quiz questions
// router.post("/generate", async (req, res) => {
//   const { topic, numberOfQuestions = 1 } = req.body;

//   try {
//     const response = await client.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [
//         {
//           role: "user",
//           content: `
// Generate ${numberOfQuestions} multiple-choice quiz questions on the topic: "${topic}". 

// Each question must include:
// - A question
// - 4 options: A, B, C, D
// - The correct answer

// Format the output ONLY as a JSON array. Example:

// [
//   {
//     "question": "What is ... ?",
//     "options": { "A": "...", "B": "...", "C": "...", "D": "..." },
//     "answer": "B"
//   }
// ]
// `
//         }
//       ]
//     });

//     // Get the generated text
//     const aiText = response.choices[0].message.content;

//     // Convert text to JSON
//     const questions = JSON.parse(aiText);

//     res.json({ questions });

//   } catch (err) {
//     console.log("AI Error:", err);
//     res.status(500).json({ message: "AI generation failed" });
//   }
// });

// module.exports = router;
